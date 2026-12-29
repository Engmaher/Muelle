//! Safe, read-only view of Windows appearance preferences relevant to File Explorer.
//!
//! Windows exposes these as user-wide personalization preferences, not as
//! independent Explorer-only controls. Elia therefore reads them and links
//! to the supported Windows Settings page instead of patching Explorer.

use serde::Serialize;

use crate::system;

#[derive(Clone, Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Snapshot {
    pub app_light_theme: Option<bool>,
    pub system_light_theme: Option<bool>,
    pub transparency_preference: Option<bool>,
    pub accent_color: Option<String>,
    pub settings_scope: &'static str,
    pub custom_toolbar_supported: bool,
    pub custom_folder_background_supported: bool,
    pub per_window_corner_radius_supported: bool,
}

#[must_use]
pub fn read() -> Snapshot {
    Snapshot {
        app_light_theme: system::app_uses_light_theme(),
        system_light_theme: system::system_uses_light_theme(),
        transparency_preference: system::transparency_preference(),
        accent_color: system::accent_color().map(|[r, g, b]| format!("#{r:02X}{g:02X}{b:02X}")),
        settings_scope: "system-wide",
        custom_toolbar_supported: false,
        custom_folder_background_supported: false,
        per_window_corner_radius_supported: false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn snapshot_marks_unsupported_explorer_patches_as_unavailable() {
        let snapshot = read();
        assert!(!snapshot.custom_toolbar_supported);
        assert!(!snapshot.custom_folder_background_supported);
        assert!(!snapshot.per_window_corner_radius_supported);
        assert_eq!(snapshot.settings_scope, "system-wide");
    }
}
