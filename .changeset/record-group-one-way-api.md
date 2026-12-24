---
"@tc96/ui": minor
---

`RecordGroup` has one way to do each thing, and a group that shows rows only no longer loads the menus and the filter (69 KB gzipped to 19 KB).

- Header commands go in `actions`: `RecordGroupAction` (an icon button, or a text button without `icon`), the new `RecordGroupActionMenu` and `RecordGroupFilter`. The `add`, `filter` and `viewAll` props are gone.
- `RecordGroupItem` opens with `href`, `onClick` or `render`, with `meta` for text and `trailing` for controls. `RecordGroupLink`, `interactive` and the `children` of an item are gone.
- The `icon` of `RecordGroupMetric` is a component, not an element.
- Gone, with no use: `RecordGroupDivider`, `loading` of `RecordGroupRow`, `collapsible` of `RecordGroupSubgroup`, the columns of the metrics and `count` of `RecordGroupView`.

`RecordGroupView` keeps its other props.
