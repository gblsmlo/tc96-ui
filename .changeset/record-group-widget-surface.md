---
"@tc96/ui": minor
---

`RecordGroup` (`card` and `inset`), `Activity` `card` and `Widget` share one surface: the `Card` with its fill, border and shadow. The group is no longer a muted panel, its padding is 16px and its title is semibold. `Widget` shows its border, and with `density="compact"` its title is 14px. `RecordGroupMetric` is filled with `--muted`.

`--card-shadow` is lighter in the light mode of every preset: `0 1px 2px 0` at 5%.
