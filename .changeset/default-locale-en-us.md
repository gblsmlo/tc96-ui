---
"@tc96/ui": minor
---

**Breaking:** dates, numbers and money are written in `en-US` when no `locale` is passed; before, in `pt-BR`. An app in Portuguese passes `locale="pt-BR"`. `Collection` takes its built-in texts from the same `locale`, and the calendar grids follow it when no `calendarLocale` is passed. `RichTextEditor` gains `locale`, for its date blocks. See [Default locale](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#11-default-locale).
