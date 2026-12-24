---
"@tc96/ui": minor
---

`RecordDialog` has one way to do each thing.

- `properties` of `RecordDialog` is gone: put the values in `RecordDialogBarShell`, or use `layout="bar"` of `RecordDialogForm`.
- `title` of `RecordDialogForm` is gone: use `texts={{ title }}`.
- `titleName` and `descriptionName` of `RecordDialogHeadline` are gone: the fields are named `title` and `description`.
- The functions that only the form uses are internal: `defaultRecordDialogValue`, `formatRecordDialogStepCount`, `recordDialogMenuProperties`, `recordDialogStepProperties`, `recordDialogSteps`, `recordDialogTitleProperty`, `toggleRecordDialogProperty` and `visibleRecordDialogProperties`.
