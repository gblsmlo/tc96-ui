# avatar

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-avatar--default | primitives-avatar--default | kept | — |
| primitives-avatar-behaviors--image-replaces-the-fallback-once-loaded | primitives-avatar-behaviors--image-replaces-the-fallback-once-loaded | found by test id in place of `data-slot`; absence of the fallback asserted last | 23 |
| primitives-avatar-behaviors--fallback-shows-when-the-image-fails | primitives-avatar-behaviors--fallback-shows-when-the-image-fails | waits for the `error` status: before, it passed while the image was still loading | weak |
| primitives-avatar-behaviors--measures-thirty-two-pixels-by-default | primitives-avatar-behaviors--measures-thirty-two-pixels-by-default | test id in place of `data-slot` | 23 |
| primitives-avatar-behaviors--fallback-fills-the-avatar | primitives-avatar-behaviors--fallback-fills-the-avatar | test id in place of `data-slot` | 23 |
| primitives-avatar-behaviors--each-size-measures-its-pixels | primitives-avatar-behaviors--each-size-measures-its-pixels | test ids in place of `data-slot` and `data-pixels` | 23 |
| primitives-avatar-behaviors--initials-of-sm-are-ten-pixels | primitives-avatar-behaviors--initials-stop-shrinking-below-the-small-size | computed font size replaced by a comparison: initials in Small are as wide as in a 16px avatar | 14, 24 |
| primitives-avatar-behaviors--reports-the-loaded-status | primitives-avatar-behaviors--reports-the-loaded-status | `loaded` asserted last | weak |
| primitives-avatar-behaviors--kept-broken-image-stays-hidden | primitives-avatar-behaviors--kept-broken-image-stays-hidden | image found by alt text; `data-error` assertion removed | 23, 25 |
| primitives-avatar-behaviors--fallback-waits-for-its-delay | primitives-avatar-behaviors--fallback-waits-for-its-delay | the early absence is asserted last | weak |
| primitives-avatar-behaviors--rendered-as-button-is-reachable-by-tab | primitives-avatar-behaviors--rendered-as-button-is-reachable-by-tab | kept | — |
| primitives-avatar-behaviors--rendered-as-button-calls-on-click | primitives-avatar-behaviors--rendered-as-button-calls-on-click | kept | — |
| primitives-avatar-layouts--without-image | primitives-avatar-layouts--without-image | kept | — |
| primitives-avatar-sizes--sm | primitives-avatar-sizes--small | full size name | 14 |
| primitives-avatar-sizes--default | removed | the default value has no story; `Default` shows it | 17 |
| primitives-avatar-sizes--lg | primitives-avatar-sizes--large | full size name | 14 |
| primitives-avatar-sizes--xl | primitives-avatar-sizes--extra-large | full size name | 14 |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 17 | 16 |
| Plays | 11 | 11 |
| Tests per theme | 17 | 16 |
| Flip proof | not run | 11 of 11 proved |

## Not covered by the skill

- An element with no role whose size is the guarantee (the avatar circle): found by a test id passed as a story arg.
