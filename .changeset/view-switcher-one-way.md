---
"@tc96/ui": minor
---

`ViewSwitcher` has one way to be built, the schema, and its search starts empty each time it opens.

- `ViewSwitcherMenu`, `ViewSwitcherSearch`, `ViewSwitcherItems`, `ViewSwitcherItem` and `ViewSwitcherCreate` are internal. Describe the views with `defineViewSwitcher`.
- `useViewSwitcherState` is gone: pass `defaultValue={restoreViewSwitcherValue(schema, stored, views)}`, or keep the id in your state with `value`.
- `variant` is gone, and `onValueChange` no longer receives `reason`, which had one value.
- `listViewSwitcherViews`, `resolveViewSwitcherGroups`, `showsViewSwitcherSearch`, `viewSwitcherActionNames` and the types `GroupIdOf`, `RuntimeGroupIdOf`, `ResolvedViewSwitcherGroup` and `ResolveViewSwitcherOptions` are internal.
- A long view name is cut in a narrow toolbar. It used to run out of it.
