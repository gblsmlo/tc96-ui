import { expect, test } from 'bun:test'
import {
  assemblyFileName,
  assemblyFiles,
  assemblyMarkdown,
  assemblyReference,
} from './assembly'
import { type Assembly, defaultConfig } from './manifest'

const reference = `import { RecordPreview } from '@tc96/ui/patterns'

export default function Default() {
  return <RecordPreview />
}`

const assembly: Assembly = {
  item: 'record-preview',
  graphs: [
    {
      pattern: 'records/preview',
      nodes: [
        { id: 'RecordPreview', from: '@tc96/ui/patterns' },
        { id: 'RecordPreviewBody', from: '@tc96/ui/patterns' },
      ],
      edges: [
        {
          parent: 'RecordPreview',
          child: 'RecordPreviewBody',
          slot: 'children',
          cardinality: 'one',
          provider: true,
        },
      ],
      reference: 'patterns-records-preview--with-group',
    },
    {
      pattern: 'records/group',
      nodes: [{ id: 'RecordGroup', from: '@tc96/ui/patterns' }],
      edges: [],
      reference: 'patterns-records-group--inside-record-preview',
    },
  ],
  reference: { story: 'patterns-records-preview--with-group', code: reference },
}

test('writes the parts, every graph and the reference into the markdown', () => {
  const markdown = assemblyMarkdown(assembly)

  expect(markdown).toStartWith('# Assemble records/preview\n')
  expect(markdown).toContain(
    "| `RecordPreviewBody` | `import { RecordPreviewBody } from '@tc96/ui/patterns'` |",
  )
  expect(markdown).toContain(
    '- `RecordPreview` > `RecordPreviewBody` (children, one), requires the parent above it',
  )
  expect(markdown).toContain(
    '### records/group\n\n- Mounted alone: its parts render inside it.',
  )
  expect(markdown).toContain('`patterns-records-preview--with-group`')
})

test('reads back the exact reference code from the markdown', () => {
  expect(assemblyReference(assemblyMarkdown(assembly))).toBe(reference)
  expect(assemblyReference('# Assemble nothing\n')).toBeUndefined()
})

test('places one ASSEMBLY.md in the pattern folder under the patterns path', () => {
  const [file, ...rest] = assemblyFiles([assembly], defaultConfig)

  expect(rest).toEqual([])
  expect(file).toMatchObject({
    path: `patterns/records/preview/${assemblyFileName}`,
    target: `~/${defaultConfig.paths.patterns}/records/preview/${assemblyFileName}`,
    type: 'registry:file',
  })
  expect(assemblyFiles([], defaultConfig)).toEqual([])
})
