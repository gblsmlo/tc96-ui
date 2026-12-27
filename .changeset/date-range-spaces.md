---
"@tc96/ui": patch
---

`formatDateRange` always writes plain spaces around the dash. Node and the browser wrote different ones, so a page with a date range, such as the week of the calendar, failed to hydrate.
