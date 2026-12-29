---
'@tc96/ui': minor
---

**Breaking, in `tc96 add`:** `documents-1` and `documents-2` no longer draw the strip of pinned documents above the gallery cards, because the pinned cards now stay in place in the gallery itself. The `pinnedRecords` prop, `DocumentsPinned`, `DocumentsPinnedProps` and the `unpinRecord` text are gone: remove the prop and put the pinned records first in `records`. Installed copies do not change.
