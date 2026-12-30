---
'@tc96/ui': minor
---

The record pages (`RecordSingle*`) have less for an app to write around them.

- While `pending`, a page shows nothing of the record before. Seven of them kept its activity, contacts or documents on screen.
- Every page takes `addableGroups`, the groups that show their add button, and `propertyAccess`, which hides or locks a property. Only `RecordSingleFinance1` had them.
- `SingleShell` is an `article`, named by the title of the record in the blocks, and fills the height of its parent. Remove the `article` you had around it.
- The children of the `sidebar` of `SingleShell` are 8px apart, not 16px. A page that wrapped them in its own column looks the same.
