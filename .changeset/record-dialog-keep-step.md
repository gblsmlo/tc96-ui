---
"@tc96/ui": patch
---

`RecordDialogForm` keeps the current step when `defaultValues` change while it is open, such as when picking a contract fills other fields. It went back to the first step.
