# Patterns

- Status: verified
- Applies to: `packages/patterns`

What a pattern is and its rules are in [foundations/patterns.md](foundations/patterns.md)
(`PATTERN-*`). This map holds the behavior the owner decided, pattern by pattern, which
looks like a choice of the code and is not: changing one is a question to the owner
first. The record patterns are in [records/README.md](../packages/patterns/src/records/README.md#12-decisions).

## Collection

| Decision | Date |
|---|---|
| A screen downloads only what it draws: what a definition does not declare, or only a gesture opens, comes by `import()`. `first-load.test.ts` checks it | 2026-12-30 |
| `extendCollection` with `add.subRecords` turns a flat definition into a tree, so one domain serves both uses | 2026-12-13 |
| No scrollbar covers the content | 2026-12-26 |
| A sort has no direction of its own in the format: another sort starts at `asc`, and only the default one keeps its default direction | #761 |

**Marks and actions**

| Decision | Date |
|---|---|
| At most two controls stand before a title: the selection checkbox and the complete toggle. The marks come after it, favorite first, pin second | 2026-12-29 |
| `record.favorite` and `record.pin` are the one way to offer the two marks | 2026-12-29 |
| The favorite is always visible on a favorite, and on the others only on hover or keyboard focus | 2026-12-29 |
| In the table, the grid and the list, the marks act from the star and the selection bar, never from the row menu; with no `selection`, from the row menu. A kanban or gallery card has them in its menu | 2026-12-29 |
| The favorites are the last fixed view, and then no filter offers them again | 2026-12-29 |
| On the selection bar, an action with `menu: 'more'` goes to one "more" button, and the destructive ones form a group after a divider | 2026-12-13 |
| Two actions linked by `toggleOf`, such as pin and unpin, share one place and never show together | 2026-12-26 |

## Table, data grid and list

| Decision | Date |
|---|---|
| A click on a title sorts ascending, then flips the direction, and never clears the sort | 2026-12-30 |
| Resizing a column is off by default; `enableColumnResizing` turns it on | 2026-12-30 |
| Header titles are text, with no icon; the `icon` of a column shows on the kanban card | 2026-12-30 |
| Each table sets its own widths, with no automatic rule. Only a column with `meta.grow` takes the spare width, and a control column never does | 2026-12-10, 2026-12-13 |
| While loading, the table shows `loadingCount` rows, or 10. It never follows the page size or the last count | 2026-12-09 |

## Kanban

| Decision | Date |
|---|---|
| A card has no button that changes the status: moving it to another column does | 2026-12-26 |
| The display menu offers every declared grouping; a card drags only in one with `movable` | #762 |
| A pinned card stays first in its column, the others scroll under it, and it still drags to another column | 2026-12-29 |
| `KanbanCard` is only structure, with no content props | 2026-11-14 |
| Every trigger of a card footer is a `secondary` button | 2026-12-13 |

## Gallery

| Decision | Date |
|---|---|
| A gallery selects nothing: no select box and no selection bar. The menu of each card has every action | 2026-12-29 |
| Pinned records stay in an area of their own above the grid. In `Collection` each is a compact list row | 2026-12-31 |

## Widgets

| Decision | Date |
|---|---|
| A widget sets no width: the container does. The narrowest one is 380px, so check a layout from there up | 2026-12-25, 2026-12-31 |
| A block passes its loading, error and empty states to `Widget` and never draws them. While loading, the title and the description stay | 2026-12-30 |
| The `card` variant keeps the border of `Card`, because in some themes the card and the page are both white | 2026-12-27 |
| In `compact`, the title is 14px, as in a `RecordGroup`, so both line up in one column | 2026-12-27 |
| What completes the main value goes in the `label` of `Amount`, on the same line | 2026-12-25 |
| The color of a trend is on the arrow and the text, with no background: a trend is not a status | 2026-12-28 |
| A part that repeats across groups of widgets lives in the pattern, as `StatList` | 2026-12-25 |

## Status

| Decision | Date |
|---|---|
| `StatusBadge` is the one place that decides how a status looks. `Badge` has no status color: a category takes `secondary` or `outline` | 2026-12-28 |
| The background has 4% of the color, 8% in the dark theme, and the text 60% of it: a stronger tint fails the contrast in more themes | 2026-12-27 |
| `plan` has the neutral color of a task before it starts, never purple, which is a task in progress | 2026-12-27 |

## Page

| Decision | Date |
|---|---|
| A page has no sidebar of the app: that is the app shell | 2026-12-04 |
| The content region of `PageFrame` does not scroll: a `Collection` in it scrolls in its own body, and a form brings a `ScrollArea` | 2026-12-23 |
| `SingleShell` keeps 40px between the body and the sidebar, and `PageFrame` 16px | 2026-12-27 |
| The groups that close the body of a `SingleShell` are 16px apart and 32px under the content | 2026-12-27 |
| `PageFrameGrid` is the grid of a page of cards, and a page that uses it passes no `sidebar` | 2026-12-31 |

## Properties

| Decision | Date |
|---|---|
| The `placeholder` of a property wins over the general text for an empty value | 2026-12-06 |
| The control at the end shows on hover in `plain` and always in `badge` | 2026-12-28 |
| With `summary`, a single choice shows its own icon | 2026-12-29 |
| With `link`, a text ends with a button that opens the address in a new tab | 2026-12-29 |

## Settings

| Decision | Date |
|---|---|
| The card and the header of a section are not part of the schema: `SettingsFields` draws only the rows | 2026-12-06 |
| The first and the last row are 24px from the edge of the card, as the sides. A card with groups has 16px on the four sides | 2026-12-03, 2026-11-02 |
| The rows of a `SettingsCollapsed` line up with the plain rows of the same card | 2026-12-03 |

## Chats panel and flow

| Decision | Date |
|---|---|
| The surface of the chats panel is the plain `Card`, as in `RecordGroup` and `Widget` | 2026-12-27 |
| The step library has the header of a record group, a switch between grid and list, a filter by group, and no search | 2026-12-24 |
