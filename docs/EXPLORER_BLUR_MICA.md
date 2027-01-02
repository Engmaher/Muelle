# Optional ExplorerBlurMica integration

Elia provides a shortcut to the **official ExplorerBlurMica releases**. This is an optional third-party add-on, not an Elia component.

- Project: https://github.com/Maplespe/ExplorerBlurMica
- Official releases: https://github.com/Maplespe/ExplorerBlurMica/releases
- Upstream README and configuration: https://github.com/Maplespe/ExplorerBlurMica/blob/main/README.md
- Upstream license file: https://github.com/Maplespe/ExplorerBlurMica/blob/main/COPYING.LESSER

## What it adds

ExplorerBlurMica describes support for Blur, Acrylic, Mica and MicaAlt effects, custom light/dark blend colors, and optional clearing of selected Explorer UI backgrounds. Effect availability depends on the Windows version; Mica and MicaAlt are Windows 11 effects, while Acrylic and Blur (Clear) also support Windows 10.

## Important packaging and safety boundary

Elia deliberately does **not** bundle, download, register, or execute the third-party DLL.

The upstream installation instructions require registering `ExplorerBlurMica.dll` with `regsvr32` as administrator. The upstream scripts also forcibly stop and restart Explorer. A DLL loaded into Explorer can cause Explorer instability or crashes on incompatible systems.

The upstream repository identifies LGPL-3.0, but its 2.1.0 release notes state that complete source code has not been published for releases from 2.0.0 onward. Until the licensing and corresponding-source status of the exact binary release is independently clarified, Elia must not redistribute or repackage that binary.

## User-controlled installation

1. Open the official releases page from Elia's Explorer section.
2. Read the upstream release notes and compatibility notes for the installed Windows version.
3. Create a Windows restore point and keep the upstream recovery/uninstall instructions available.
4. Download and install only from the upstream release page, following the author's current instructions. This is a manual, user-initiated operation outside Elia.
5. If Explorer becomes unstable, use the upstream emergency recovery instructions. The upstream README says holding **Esc** while opening Explorer can help recover access so the add-on can be uninstalled.

## Configuration reference

The upstream configuration supports:

- `effect=0`: Blur (limited to Windows 11 through 22H2)
- `effect=1`: Acrylic
- `effect=2`: Mica (Windows 11)
- `effect=3`: Blur (Clear)
- `effect=4`: MicaAlt (Windows 11)
- Light and dark RGBA blend colors
- Optional address-bar, scrollbar, and WinUI background adjustments

Consult the upstream README for current details. Elia does not edit the third-party configuration or registry in this integration step.

## Future integration requirements

Before Elia offers one-click install/configuration, it must have a reviewed and redistributable upstream package, pinned release and SHA-256 verification, explicit user consent, Windows-version checks, a backup/recovery path, safe registration/unregistration, and tests covering Explorer restart/crash recovery. The current UI shortcut is informational only.
