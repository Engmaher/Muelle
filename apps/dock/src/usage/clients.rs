//! Which AI clients are running, and whether Claude is Code or Desktop.

use std::{
    fs,
    io::{Read, Seek, SeekFrom},
    path::{Path, PathBuf},
    sync::Mutex,
};
use windows::Win32::{
    Foundation::{CloseHandle, HWND, LPARAM},
    System::Diagnostics::ToolHelp::{
        CreateToolhelp32Snapshot, PROCESSENTRY32W, Process32FirstW, Process32NextW,
        TH32CS_SNAPPROCESS,
    },
};

use super::{ActiveProviders, Provider};

#[derive(Clone, Copy, Default, PartialEq, Eq)]
pub(super) struct ActiveClients {
    pub(super) providers: ActiveProviders,
    pub(super) antigravity: bool,
    pub(super) claude_desktop: bool,
}

/// Compares a Windows process name to an ASCII executable name without
/// allocating or converting every process entry to a String.
fn process_name_is(actual: &[u16], expected: &str) -> bool {
    actual.len() == expected.len()
        && actual.iter().zip(expected.bytes()).all(|(&unit, byte)| {
            unit == u16::from(byte.to_ascii_lowercase())
                || unit == u16::from(byte.to_ascii_uppercase())
        })
}

/// Only show a provider while its local client is running. A stored login by
/// itself does not imply the client is in use. Walks every process: call it
/// off the UI thread (see `Monitor::active`).
pub(super) fn active_clients() -> ActiveClients {
    // SAFETY: The snapshot handle is closed before this function returns.
    let Ok(snapshot) = (unsafe { CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0) }) else {
        return ActiveClients::default();
    };
    let mut entry = PROCESSENTRY32W {
        dwSize: std::mem::size_of::<PROCESSENTRY32W>() as u32,
        ..Default::default()
    };
    let mut active = ActiveProviders::default();
    let mut antigravity = false;
    let mut claude_desktop = false;
    let mut claude_windows = None;
    // SAFETY: `entry` has the documented size and belongs to this snapshot.
    if unsafe { Process32FirstW(snapshot, &mut entry) }.is_ok() {
        loop {
            let name_len = entry
                .szExeFile
                .iter()
                .position(|&unit| unit == 0)
                .unwrap_or(entry.szExeFile.len());
            let name = &entry.szExeFile[..name_len];
            if process_name_is(name, "claude.exe") {
                if !claude_desktop
                    && let Some(desktop) =
                        claude_process_in_use(entry.th32ProcessID, &mut claude_windows)
                {
                    active.0[Provider::Claude as usize] = true;
                    claude_desktop = desktop;
                }
            } else if process_name_is(name, "codex.exe") {
                active.0[Provider::Codex as usize] = true;
            } else if process_name_is(name, "opencode.exe")
                || process_name_is(name, "opencode-desktop.exe")
                || process_name_is(name, "opencode-cli.exe")
            {
                active.0[Provider::OpenCode as usize] = true;
                active.0[Provider::Zai as usize] = true;
            } else if process_name_is(name, "zai.exe") {
                active.0[Provider::Zai as usize] = true;
            } else if process_name_is(name, "gemini.exe") {
                active.0[Provider::Gemini as usize] = true;
            } else if process_name_is(name, "antigravity.exe")
                || process_name_is(name, "agy.exe")
            {
                active.0[Provider::Gemini as usize] = true;
                antigravity = true;
            }
            // SAFETY: The snapshot and entry remain valid for this iteration.
            if unsafe { Process32NextW(snapshot, &mut entry) }.is_err() {
                break;
            }
        }
    }
    // SAFETY: `snapshot` came from CreateToolhelp32Snapshot above.
    unsafe {
        let _ = CloseHandle(snapshot);
    }
    ActiveClients {
        providers: active,
        antigravity,
        claude_desktop,
    }
}

/// Some(false) is Code, Some(true) is a Desktop application window.
pub(super) fn claude_process_in_use(pid: u32, windows: &mut Option<Vec<u32>>) -> Option<bool> {
    use windows::Win32::{
        System::Threading::{
            OpenProcess, PROCESS_NAME_WIN32, PROCESS_QUERY_LIMITED_INFORMATION,
            QueryFullProcessImageNameW,
        },
        UI::WindowsAndMessaging::{
            EnumWindows, GWL_EXSTYLE, GetWindowLongPtrW, GetWindowTextLengthW,
            GetWindowThreadProcessId, IsWindowVisible, WS_EX_TOOLWINDOW,
        },
    };
    use windows::core::{BOOL, PWSTR};
    static IMAGES: std::sync::OnceLock<Mutex<std::collections::HashMap<PathBuf, bool>>> =
        std::sync::OnceLock::new();
    let path = unsafe {
        OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, false, pid)
            .ok()
            .and_then(|handle| {
                let mut buffer = [0u16; 1024];
                let mut length = buffer.len() as u32;
                let result = QueryFullProcessImageNameW(
                    handle,
                    PROCESS_NAME_WIN32,
                    PWSTR(buffer.as_mut_ptr()),
                    &mut length,
                );
                let _ = CloseHandle(handle);
                result
                    .ok()
                    .map(|()| PathBuf::from(String::from_utf16_lossy(&buffer[..length as usize])))
            })
    };
    if let Some(path) = path {
        let cache = IMAGES.get_or_init(Default::default);
        let cached = cache
            .lock()
            .unwrap_or_else(std::sync::PoisonError::into_inner)
            .get(&path)
            .copied();
        let console = cached.unwrap_or_else(|| {
            // The CLI and Desktop share a filename. Their PE subsystem reliably
            // distinguishes a console client from Electron, independent of install path.
            let Some(console) = console_image(&path) else {
                return false;
            };
            let mut cache = cache
                .lock()
                .unwrap_or_else(std::sync::PoisonError::into_inner);
            if cache.len() >= 32 {
                cache.clear();
            }
            cache.insert(path, console);
            console
        });
        if console {
            return Some(false);
        }
    }
    // Desktop is in use only while it owns an application window (minimized
    // windows count). Background updaters/renderers do not qualify.
    unsafe extern "system" fn find(hwnd: HWND, data: LPARAM) -> BOOL {
        let owners = unsafe { &mut *(data.0 as *mut Vec<u32>) };
        if unsafe { IsWindowVisible(hwnd) }.as_bool()
            && unsafe { GetWindowLongPtrW(hwnd, GWL_EXSTYLE) } & WS_EX_TOOLWINDOW.0 as isize == 0
            && unsafe { GetWindowTextLengthW(hwnd) } > 0
        {
            let mut owner = 0;
            unsafe {
                GetWindowThreadProcessId(hwnd, Some(&mut owner));
            }
            owners.push(owner);
        }
        BOOL(1)
    }
    // Share one lazy window enumeration for all Desktop renderers in this
    // process snapshot. Code-only scans never enumerate windows.
    let owners = windows.get_or_insert_with(|| {
        let mut owners = Vec::<u32>::new();
        // SAFETY: The callback runs synchronously while this vector lives.
        unsafe {
            let _ = EnumWindows(Some(find), LPARAM((&raw mut owners) as isize));
        }
        owners
    });
    owners.contains(&pid).then_some(true)
}

pub(super) fn console_image(path: &Path) -> Option<bool> {
    let mut file = fs::File::open(path).ok()?;
    let mut dos = [0u8; 64];
    file.read_exact(&mut dos).ok()?;
    if &dos[..2] != b"MZ" {
        return None;
    }
    let offset = u32::from_le_bytes(dos[60..64].try_into().ok()?);
    if !(64..=1024 * 1024).contains(&offset) {
        return None;
    }
    file.seek(SeekFrom::Start(u64::from(offset))).ok()?;
    let mut pe = [0u8; 94];
    file.read_exact(&mut pe).ok()?;
    if &pe[..4] != b"PE\0\0" {
        return None;
    }
    Some(u16::from_le_bytes([pe[92], pe[93]]) == 3)
}

#[cfg(test)]
mod tests {
    use super::process_name_is;

    #[test]
    fn process_name_matching_is_case_insensitive_without_changing_names() {
        let name: Vec<u16> = "CoDeX.ExE".encode_utf16().collect();
        assert!(process_name_is(&name, "codex.exe"));
        assert!(process_name_is(&name, "CODEX.EXE"));
        assert!(!process_name_is(&name, "claude.exe"));
        assert!(!process_name_is(&name, "codex.exe.extra"));
    }
}
