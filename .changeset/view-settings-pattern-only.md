---
"@tc96/ui": minor
---

**Breaking:** `view-settings-1` to `view-settings-5` left the catalog. The display menu is the `ViewSettings` pattern of `@tc96/ui`: use `ViewSettingsMenu` with a schema, or compose `ViewSettings`, `ViewSettingsMenuButton` and `ViewSettingsRadioMenu`. The data blocks already get it from `Collection`. Installed copies do not change.
