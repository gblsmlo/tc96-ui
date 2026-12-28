# How to count coverage

Coverage is the items covered divided by the items the blocks offer, over every screen in scope.

## What is an item

| Block | Items | Read from |
| --- | --- | --- |
| Data block | each layout, column, sort, filter, grouping, action, edit, event and view, and the create button, the saved preference and the pagination | `<block>-definition.ts` |
| Page of a record | each property, each field of a group shown as fields, each group shown as a list | `schema-ui.ts` |
| Page of a record, the page itself | text, attention, activity, comments, answers, unread, activity view controls, load more, pending and error, and each slot such as `summary` | `types.ts` |
| Dialog, preview or widget | each field, action and list its schema or props declare | `schema-ui.ts` or `types.ts` |

`survey.ts inventory` prints the items of a definition or a schema, and names each file whose shape it does not know, such as a preview: list those by reading. The items of the page itself come from reading the props: a prop that is only a label, a locale, a time zone or a `className` is not an item.

Write the full list before counting anything as covered, and do not change it afterwards. When it must change (a new version of the block, an item counted twice), say so and count the start again with the new list, so both numbers use the same total.

## When an item is covered

All of these are true:

- The screen draws it from the consumer's data, or draws its real empty state when a record has none.
- Its command, when it has one, reaches the consumer's own action and saves. The commands of a list (add, open, the menu of a row) belong to its item.
- A `file:line` of the feature shows it.

| Seen | Counts |
| --- | --- |
| The prop is passed with a constant, a fixture or an empty handler | no |
| The value is read only because it belongs to another record, and the screen says where to change it | yes |
| The app has an equivalent outside the block, such as its own error page | no, with the reason |
| The item was removed from the definition because the domain does not have it | no, with the reason |
| The app added a column, field or action of its own | not in the total; listed apart as an addition |
| Half of an item works, such as pending without error | no |

## The table

One section per screen, one row per item, and the total at the top:

```markdown
**140 of 144 items (97.2%)**. It was 66 of 144 (46%).

| Screen, block | Items | Covered |
|---|---|---|
| Lead, `record-single-crm-1` | 25 | 24 |

## Not covered

| Item | Why |
|---|---|
| People: column `linkedin` | a person has no LinkedIn |

## Lead, `record-single-crm-1`

| Item | Where | Covered |
|---|---|---|
| property `stage` | `crm/lib/lead-values.ts:70` | yes |
```

Keep it with the other records of the delivery in the consumer. Lines move: check every `file:line` again after the last edit.

## Before trusting a number

- The rows of each screen add up to its total, and the screens add up to the sum.
- Every `file:line` exists and shows the item.
- The items of the definition were compared with the ids of the definition the app passes, not with the one that was installed.
- A total hides a weak screen: a screen under the target is named, even when the sum passes.
