---
'@tc96/ui': minor
---

`Toolbar` and `RichTextToolbar` take `variant`: `default` has the border, the background and the padding, and `plain` has none, for a toolbar inside a surface that already has a frame. The floating toolbar of `RichTextEditor` looks the same.

Change in your code:

- `RichTextToolbar` now has the frame of `Toolbar`. To keep it without one, pass `variant="plain"`.
