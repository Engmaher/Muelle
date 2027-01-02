//! Safe, reversible per-folder icon customization for ordinary user folders.
use std::os::windows::fs::MetadataExt;
use std::{
    fs,
    path::{Path, PathBuf},
    process::Command,
};

const BACKUP_NAME: &str = ".elia-folder-icon-backup";
const ICON_NAME: &str = ".elia-folder-icon.ico";
const STATE_NAME: &str = ".elia-folder-icon-state";

fn attrib(args: &[&str], path: &Path) -> Result<(), String> {
    let windir = std::env::var_os("WINDIR").ok_or("Windows directory is unavailable")?;
    let exe = PathBuf::from(windir).join("System32").join("attrib.exe");
    let status = Command::new(exe)
        .args(args)
        .arg(path)
        .status()
        .map_err(|e| e.to_string())?;
    if status.success() {
        Ok(())
    } else {
        Err("Windows could not update folder attributes".into())
    }
}

fn validate_folder(folder: &Path) -> Result<PathBuf, String> {
    let path = folder.canonicalize().map_err(|e| e.to_string())?;
    let meta = fs::symlink_metadata(&path).map_err(|e| e.to_string())?;
    if !meta.is_dir() || meta.file_type().is_symlink() {
        return Err("Choose a real folder, not a shortcut or symbolic link".into());
    }
    if path.parent().is_none() {
        return Err("A drive root cannot be customized".into());
    }
    for key in ["WINDIR", "ProgramFiles", "ProgramFiles(x86)", "ProgramData"] {
        if let Some(root) =
            std::env::var_os(key).and_then(|value| PathBuf::from(value).canonicalize().ok())
            && path.starts_with(root)
        {
            return Err("Windows and application folders are protected".into());
        }
    }
    Ok(path)
}

pub fn apply(folder: &str, icon: &str) -> Result<(), String> {
    let folder = validate_folder(Path::new(folder))?;
    let icon = Path::new(icon).canonicalize().map_err(|e| e.to_string())?;
    if icon
        .extension()
        .and_then(|x| x.to_str())
        .is_none_or(|x| !x.eq_ignore_ascii_case("ico"))
    {
        return Err("Choose an .ico file".into());
    }
    let icon_meta = fs::metadata(&icon).map_err(|e| e.to_string())?;
    if !icon_meta.is_file() || icon_meta.len() == 0 || icon_meta.len() > 2 * 1024 * 1024 {
        return Err("The icon file must be between 1 byte and 2 MB".into());
    }
    let desktop = folder.join("desktop.ini");
    let backup = folder.join(BACKUP_NAME);
    let icon_copy = folder.join(ICON_NAME);
    let state = folder.join(STATE_NAME);
    if state.exists() || backup.exists() || icon_copy.exists() {
        return Err("Elia already has an icon backup in this folder; restore it first".into());
    }
    let original_system = fs::metadata(&folder)
        .map_err(|e| e.to_string())?
        .file_attributes()
        & 0x4
        != 0;
    let had_desktop = desktop.exists();
    let desktop_attributes = if had_desktop {
        fs::metadata(&desktop)
            .map_err(|e| e.to_string())?
            .file_attributes()
    } else {
        0
    };
    if had_desktop {
        fs::copy(&desktop, &backup).map_err(|e| e.to_string())?;
    }
    fs::write(
        &state,
        format!(
            "had_desktop={}\nsystem={}\ndesktop_hidden={}\ndesktop_system={}\ndesktop_readonly={}\n",
            had_desktop,
            original_system,
            desktop_attributes & 0x2 != 0,
            desktop_attributes & 0x4 != 0,
            desktop_attributes & 0x1 != 0
        )
    )
        .map_err(|e| e.to_string())?;
    if let Err(error) = fs::copy(&icon, &icon_copy) {
        let _ = fs::remove_file(&backup);
        let _ = fs::remove_file(&state);
        return Err(error.to_string());
    }
    let ini = format!(
        "[.ShellClassInfo]\nIconResource={},0\n",
        icon_copy.display()
    );
    if let Err(error) = fs::write(&desktop, ini) {
        let _ = restore(&folder.to_string_lossy());
        return Err(error.to_string());
    }
    if let Err(error) = attrib(&["+h", "+s"], &desktop)
        .and_then(|_| attrib(&["+h", "+s"], &icon_copy))
        .and_then(|_| attrib(&["+h", "+s"], &backup).or(Ok(())))
        .and_then(|_| attrib(&["+h", "+s"], &state).or(Ok(())))
        .and_then(|_| attrib(&["+s"], &folder))
    {
        let _ = restore(&folder.to_string_lossy());
        return Err(error);
    }
    Ok(())
}

pub fn restore(folder: &str) -> Result<(), String> {
    let folder = validate_folder(Path::new(folder))?;
    let desktop = folder.join("desktop.ini");
    let backup = folder.join(BACKUP_NAME);
    let icon_copy = folder.join(ICON_NAME);
    let state = folder.join(STATE_NAME);
    if !state.exists() {
        return Err("No Elia icon backup was found in this folder".into());
    }
    let details = fs::read_to_string(&state).map_err(|e| e.to_string())?;
    let had_desktop = details.lines().any(|line| line == "had_desktop=true");
    let original_system = details.lines().any(|line| line == "system=true");
    let desktop_hidden = details.lines().any(|line| line == "desktop_hidden=true");
    let desktop_system = details.lines().any(|line| line == "desktop_system=true");
    let desktop_readonly = details.lines().any(|line| line == "desktop_readonly=true");
    if desktop.exists() {
        attrib(&["-h", "-s"], &desktop).ok();
    }
    if had_desktop {
        fs::copy(&backup, &desktop).map_err(|e| e.to_string())?;
        if desktop_hidden {
            attrib(&["+h"], &desktop).ok();
        }
        if desktop_system {
            attrib(&["+s"], &desktop).ok();
        }
        if desktop_readonly {
            attrib(&["+r"], &desktop).ok();
        }
    } else if desktop.exists() {
        fs::remove_file(&desktop).map_err(|e| e.to_string())?;
    }
    for path in [&backup, &icon_copy, &state] {
        if path.exists() {
            attrib(&["-h", "-s"], path).ok();
            fs::remove_file(path).map_err(|e| e.to_string())?;
        }
    }
    if !original_system {
        attrib(&["-s"], &folder)?;
    }
    Ok(())
}
