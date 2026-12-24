---
"@tc96/ui": minor
---

`RecordProperties` shows the properties of its `schema`, in their order. `visible` is gone: it was a second way to say the same. To show some of them, pass a schema with those properties.

A function written inline in `render` now gets the types of its context; before, its parameters were `any`.
