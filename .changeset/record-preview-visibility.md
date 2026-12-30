---
'@tc96/ui': minor
---

`TagsProperty`, and a `tags` field of `defineRecordGroup`, `defineRecordPreview`, `defineRecordProperties` and `defineRecordDialog`, take `display: 'summary'`, which writes the choices in one button that opens the list. `valueIcon` (`icon` in `TagsProperty`) replaces the tag icon, an option with `exclusive: true` clears the others, and `allowEmpty: false` keeps the last choice. The list shows the icon of each option. A `select` field takes `valueIcon` too, shown when the chosen option has no icon. A `slot` section of `defineRecordPreview` with `keepWhileLoading: true` stays while the record loads. The vocabulary has the property icons `private`, `public`, `reminders` and `repeat`.

In the blocks `record-preview-1`, `-2` and `-3`, the tags are a count, the reminders have a bell, the repeat has its arrows and the visibility is a list of choices: Public or Private, which stand alone, or any of Owner, Team and Followers. Its value is now a list: `['public']` in place of `'everyone'`, `['team']` in place of `'team'` and `['owner']` in place of `'owners'`.

The activity tab of `record-preview-2` is now the `Activity` pattern with a comment field, filled by the new prop `activity`. It was a list group: `value.activity` and `groups.activity` are no longer read, and `activityRecordGroupSchema` left the block.

The new block `record-group-activity-1` is the activity of a record with comments, answers, filters and a comment field. The record pages, `record-preview-2` and the new block mount the same component, `RecordGroupActivity`. It takes the place of `record-activity-1`, which left the catalog: the CLI answers the old name with the new one.

The block `record-summary-1` left the catalog with no new name: use `RecordGroupView` with a `fields` schema. Installed copies do not change.
