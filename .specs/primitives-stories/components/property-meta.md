## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| (new) | primitives-propertymetaicon-behaviors--icon-is-hidden-from-assistive-technology | written | 28 |
| (new) | primitives-propertymetaicon--default | written | 28 |
| (new) | primitives-propertymetaicon-variants--danger | written | 28 |
| (new) | primitives-propertymetaicon-variants--info | written | 28 |
| (new) | primitives-propertymetaicon-variants--purple | written | 28 |
| (new) | primitives-propertymetaicon-variants--success | written | 28 |
| (new) | primitives-propertymetaicon-variants--teal | written | 28 |
| (new) | primitives-propertymetaicon-variants--warning | written | 28 |
| (new) | primitives-propertymetaicon-variants--thin | written | 28 |
| (new) | primitives-propertymetaicon-variants--light | written | 28 |
| (new) | primitives-propertymetaicon-variants--bold | written | 28 |
| (new) | primitives-propertymetaicon-variants--fill | written | 28 |
| (new) | primitives-propertymetaicon-variants--duotone | written | 28 |

## Result

- Before: no stories.
- After: 13 stories, 1 play; 13 tests per theme, all passed (26 in both). Flip proof: 1 of 1 proved.
- Format, lint and types clean.

## Not adjusted

- Audit row 23, `IconIsHiddenFromAssistiveTechnology`: the icon has no role or name, so it is found with `querySelector('svg')`.
- Tone colours and weights are looks: no play asserts them.

## Not covered by the skill

- The only guarantee is a fixed `aria-hidden`. plays.md allows an attribute only when it answers the play or another input, and nothing else observable can fail here (an untitled `svg` adds nothing to a name). I wrote the play on the attribute.
- `tone` and `weight` are not props but fields of the `meta` object prop. I treated each as a look prop: one Variants story per non-default value.
