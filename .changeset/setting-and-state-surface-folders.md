---
"@tc96/ui": minor
---

The settings and state patterns have their own folders instead of sharing `surfaces/`.

- `@tc96/ui/web/patterns/surfaces/settings` is `@tc96/ui/web/patterns/setting-surface`.
- `@tc96/ui/web/patterns/surfaces/state` is `@tc96/ui/web/patterns/state-surface`.
- `tc96 add settings` and `tc96 add state-surface` keep their names and write to `<patterns>/setting-surface/` and `<patterns>/state-surface/`. Delete `<patterns>/surfaces/` after the update.

The exported components keep their names.
