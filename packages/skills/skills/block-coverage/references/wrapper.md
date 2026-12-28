# The wrapper component

One component of the feature that references the block and holds what is ours. The page renders the wrapper and does not know which block is behind it.

## Where each part lives

```text
features/<feature>/
  pages/<record>-page.tsx         reads the route and the data, renders the wrapper
  components/<record>-single.tsx  the wrapper: the only file that renders the block
  config/<record>-single.ts       schemas or definition, texts, the fixed props
  lib/<record>-values.ts          pure: our record -> props, and the edit -> our change
```

The names are examples; follow the wrappers the consumer already has.

## What goes where

| Part | Wrapper | Page |
| --- | --- | --- |
| Import and render of the block, `pending` included | yes | never |
| Texts, schemas, definition, parts, options | yes, from `config/` | no |
| Record to props, and edit to change | yes, through `lib/` | no |
| Reads, route params, navigation, session | receives them as props | yes |
| Dialogs that a command of the block opens | yes, when only this screen uses them | otherwise |

## Example

```tsx
import {
  RecordSingleCrm1,
  type RecordSingleCrm1Props,
} from '<blocks alias>/records/record-single-crm/record-single-crm-1'
import { leadFrame, leadSchemas } from '../config/lead-single'
import { leadGroupsOf, leadPropertiesOf } from '../lib/lead-values'

export interface LeadSingleProps {
  lead: Lead | undefined
  onComment: RecordSingleCrm1Props['onComment']
}

export function LeadSingle({ lead, onComment }: Readonly<LeadSingleProps>) {
  if (!lead) return <RecordSingleCrm1 {...leadFrame} pending schemas={leadSchemas} />
  return (
    <RecordSingleCrm1
      {...leadFrame}
      groups={leadGroupsOf(lead)}
      key={lead.id}
      onComment={onComment}
      properties={leadPropertiesOf(lead)}
      schemas={leadSchemas}
      title={lead.title}
    />
  )
}
```

A data block has the same shape: the wrapper passes the `definition` from `extendCollection`, the `parts`, the `state` and the records.

## Rules

- The props of the wrapper speak the language of the feature (`lead`, `onArchive`), not of the block. When the block changes, the page does not.
- One wrapper per block and screen. Two screens that differ only in a definition share one and pass the definition.
- A wrapper that only forwards every prop is not one: move the texts, options and mapping into it.
- Give it a `key` per record when the block takes a `defaultValue`, such as the rich text of `notes`: it is read once.
- No `className` to restyle the block. Use its props and accept its measures.
- What the block has no place for goes in a slot it offers (`summary`, `actions`) or beside it, never inside a copy.
- A type taken from the block may be imported in `config/`, `lib/` and `hooks/`. The component is imported only by the wrapper.

## Move a page that renders the block

1. Create the wrapper and move the block to it with all its props, unchanged.
2. Move the pending render too: it is the one that is usually left in the page.
3. Replace, in the page, the block with the wrapper; the page keeps its reads.
4. Run the tests of the page. They pass with no edit, because the screen is the same.
5. Run `survey.ts usage` and confirm that the page left the list.
