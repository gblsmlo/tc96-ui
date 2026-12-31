---
'@tc96/ui': minor
---

`List` has a `grouped` variant: the rows of one parent share one frame, with a line between them, instead of one card each. Put them in a parent with no gap, such as a `Stack` with `gap="0"`; in a `ul`, make each row the item with `render={<li />}`. It is not in `@tc96/ui/native`.
