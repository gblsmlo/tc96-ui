---
"@tc96/ui": minor
---

`SettingsRow` names its slots like the rows of the other patterns, and `StateGuard` is gone.

- `SettingsRow`: `startSlot` is `leading` and `endSlot` is `trailing`. The `data-slot` values stay.
- `StateGuard`, `StateGuardProps` and `StateGuardState` are gone. Render the data when there is data, a skeleton while it loads and `StateSurface` with a `kind` otherwise.
