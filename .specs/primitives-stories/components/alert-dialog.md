# alert-dialog

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-alertdialog--default | primitives-alertdialog--default | kept | — |
| primitives-alertdialog-behaviors--opens-from-trigger | primitives-alertdialog-behaviors--opens-from-trigger | visibility asserted last | weak |
| primitives-alertdialog-behaviors--named-by-title | primitives-alertdialog-behaviors--takes-its-name-from-the-title | renamed | 15 |
| primitives-alertdialog-behaviors--described-by-description | primitives-alertdialog-behaviors--takes-its-description-from-the-description | renamed | 15 |
| primitives-alertdialog-behaviors--no-description-leaves-it-undescribed | primitives-alertdialog-behaviors--no-description-leaves-it-undescribed | kept | — |
| primitives-alertdialog-behaviors--focus-moves-to-cancel-on-open | primitives-alertdialog-behaviors--focus-moves-to-cancel-on-open | kept | — |
| primitives-alertdialog-behaviors--focus-lands-on-confirm-without-cancel | primitives-alertdialog-behaviors--focus-lands-on-confirm-without-cancel | kept | — |
| primitives-alertdialog-behaviors--focus-stays-inside | primitives-alertdialog-behaviors--focus-stays-inside | last focus asserted outside `waitFor`, so the flip proof holds | weak |
| primitives-alertdialog-behaviors--ignores-outside-press | primitives-alertdialog-behaviors--ignores-outside-press | presses the point outside the popup in place of a `data-slot` query | 23 |
| primitives-alertdialog-behaviors--closes-on-escape | primitives-alertdialog-behaviors--closes-on-escape | closing asserted last | weak |
| primitives-alertdialog-behaviors--returns-focus-to-trigger-on-close | primitives-alertdialog-behaviors--returns-focus-to-trigger-on-close | kept | — |
| primitives-alertdialog-behaviors--cancel-closes-without-confirming | primitives-alertdialog-behaviors--cancel-closes-without-confirming | kept | — |
| primitives-alertdialog-behaviors--confirm-calls-on-confirm-and-closes | primitives-alertdialog-behaviors--confirm-calls-on-confirm-and-closes | closing asserted last | weak |
| primitives-alertdialog-behaviors--spans-bottom-edge-on-mobile | primitives-alertdialog-behaviors--spans-bottom-edge-on-mobile | measures the `alertdialog` itself, no `data-slot` | 23 |
| primitives-alertdialog-behaviors--floats-inside-margins-on-mobile-when-not-stuck | primitives-alertdialog-behaviors--floats-inside-margins-on-mobile-when-not-stuck | measures the `alertdialog` itself, no `data-slot` | 23 |
| primitives-alertdialog-behaviors--escape-closes-only-the-nested-dialog | primitives-alertdialog-behaviors--escape-closes-only-the-nested-dialog | ends on focus back in the parent dialog | weak |
| primitives-alertdialog-behaviors--detached-trigger-opens-it | primitives-alertdialog-behaviors--detached-trigger-opens-it | focus return split out | 22 |
| primitives-alertdialog-layouts--body-between-header-and-footer | primitives-alertdialog-layouts--body-between-header-and-footer | kept | — |
| primitives-alertdialog-layouts--detached-trigger | primitives-alertdialog-layouts--detached-trigger | kept | — |
| primitives-alertdialog-layouts--inside-dialog | primitives-alertdialog-layouts--inside-dialog | kept | — |
| primitives-alertdialog-layouts--without-description | primitives-alertdialog-layouts--without-description | kept | — |
| primitives-alertdialog-layouts--without-cancel | primitives-alertdialog-layouts--without-cancel | kept | — |
| primitives-alertdialog-layouts--bottom-edge-on-mobile | primitives-alertdialog-layouts--bottom-edge-on-mobile | kept | — |
| primitives-alertdialog-layouts--floating-on-mobile | primitives-alertdialog-layouts--floating-on-mobile | kept | — |
| primitives-alertdialog-states--open | primitives-alertdialog-states--open | kept | — |
| primitives-alertdialog-variants--footer-bare | primitives-alertdialog-variants--footer-bare | kept | — |
| (new) | primitives-alertdialog-behaviors--detached-trigger-gets-focus-back-on-close | split from `DetachedTriggerOpensIt` (row 22) | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 26 | 27 |
| Plays | 16 | 17 |
| Tests per theme | 26 | 27 |
| Flip proof | not run | 17 of 17 proved |

## Not covered by the skill

- A last assertion that only exists inside `waitFor` is not proved by the flip script: repeated once after the wait.
- A popup cleanup with its own `expect` at the end of a play: kept in a helper outside the play.
