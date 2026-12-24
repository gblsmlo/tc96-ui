---
"@tc96/ui": minor
---

`ViewSettings` and `ViewSettingsMenu` export only what a consumer uses.

- `ViewSettingsFieldSection` and `ViewSettingsShowAllFields` are internal: describe the fields in `fields` of `defineViewSettings`.
- `useViewSettingsState` is gone: pass `defaultValue={restoreViewSettings(schema, stored)}`, or keep the value in your state with `value`.
- `clearViewSettingsFilters`, `isViewSettingsModified`, `resetViewSettings`, `resolveViewSettingsLayout` and the type `ResolvedViewSettings` are internal: the menu applies them.
- The type `ViewSettingsIconMap` is exported.
- A menu with no footer item no longer ends in a separator.
