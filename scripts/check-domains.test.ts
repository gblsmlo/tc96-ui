import { afterEach, beforeEach, expect, test } from 'bun:test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  checkDomains,
  type DomainRule,
  formatReport,
  readExceptions,
} from './check-domains'

const uiRoot = 'packages/primitives/src'

const definition = `import { defineCollection } from '@tc96/patterns/collection/core'

export const sampleDefinition = defineCollection({
  key: 'sample',
  layouts: { datatable: true },
  columns: [{ id: 'title' }, { id: 'owner' }],
  filters: { owner: { options: 'people', icon: 'owner' } },
  actions: { archive: { on: 'selection', icon: 'archive' } },
} as never)
`

const parts = `import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { sampleDefinition } from './sample-definition'

const Cell = () => null
const OwnerIcon = () => null

export const sampleParts = defineCollectionParts(sampleDefinition, {
  cells: { title: Cell, owner: Cell },
  icons: { owner: OwnerIcon },
} as never)
`

const mount = `import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import { sampleDefinition } from './sample-definition'
import { sampleParts } from './sample-parts'

export function Sample(props: { definition?: typeof sampleDefinition }) {
  const { definition } = props
  return <Collection definition={definition ?? sampleDefinition} parts={sampleParts} />
}
`

const conforming: Record<string, string> = {
  'sample-definition.ts': definition,
  'sample-parts.tsx': parts,
  'sample.tsx': mount,
}

let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'tc96-domains-'))
})

afterEach(() => rm(root, { recursive: true, force: true }))

async function sample(files: Record<string, string | undefined>) {
  const directory = join(root, 'sample')
  await mkdir(join(directory, 'contexts'), { recursive: true })
  await mkdir(join(root, 'shared'), { recursive: true })
  for (const [name, text] of Object.entries(files))
    if (text !== undefined) await writeFile(join(directory, name), text)
  return checkDomains({ dataRoot: root, uiRoot })
}

const replace = (text: string, from: string, to: string) => {
  expect(text).toContain(from)
  return text.replace(from, to)
}

function rulesOf(report: ReturnType<typeof checkDomains>) {
  return report.failures.map(({ domain, rule }) => `${domain}: ${rule}`)
}

function expectFailure(
  report: ReturnType<typeof checkDomains>,
  rule: DomainRule,
) {
  expect(rulesOf(report)).toContain(`sample: ${rule}`)
}

test('a conforming domain passes and shared is not a domain', async () => {
  const report = await sample(conforming)
  expect(report.domains).toEqual(['sample'])
  expect(report.failures).toEqual([])
})

test('numbered blocks of one entity are a domain each, with the shared folder of the entity', async () => {
  const entity = join(root, 'sample')
  const files: Record<string, string> = {
    'shared/sample-definition.ts': definition,
    'shared/sample-parts.tsx': parts,
    'sample-1/sample-1.tsx': mount.replaceAll(
      "'./sample-",
      "'../shared/sample-",
    ),
    'sample-2/sample-2.tsx': 'export const Sample2 = () => null\n',
  }
  for (const [name, text] of Object.entries(files)) {
    await mkdir(join(entity, name, '..'), { recursive: true })
    await writeFile(join(entity, name), text)
  }
  const report = checkDomains({ dataRoot: root, uiRoot })
  expect(report.domains).toEqual(['sample-1', 'sample-2'])
  expect(rulesOf(report)).toEqual(['sample-2: mounts-collection'])
})

test('separate-definition: a collection declared in the mount fails', async () => {
  const report = await sample({
    'sample.tsx': `import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import { defineCollection } from '@tc96/patterns/collection/core'

const sampleDefinition = defineCollection({ key: 'sample', columns: [] } as never)

export function Sample(props: { definition?: typeof sampleDefinition }) {
  const { definition } = props
  return <Collection definition={definition ?? sampleDefinition} />
}
`,
  })
  expectFailure(report, 'separate-definition')
})

test('separate-definition: a context whose definition lives in the mount fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-views.ts': `import { sampleDefinition } from './sample-definition'
import { sampleOther } from './sample'

export const sampleViews = { main: sampleDefinition, other: sampleOther } as const
`,
  })
  const failure = report.failures.find(
    (item) => item.rule === 'separate-definition',
  )
  expect(failure?.domain).toBe('sample')
  expect(failure?.message).toContain('context other')
})

test('react-free-definition: a definition that imports a component fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-definition.ts': `import { Badge } from '@tc96/primitives/badge'\n${definition}\nexport const badge = Badge\n`,
  })
  expectFailure(report, 'react-free-definition')
})

test('react-free-definition: an icon package reached through another file fails, a type import does not', async () => {
  const report = await sample({
    ...conforming,
    'sample-options.ts': `import { TagIcon } from '@phosphor-icons/react'\nexport const tagIcon = TagIcon\n`,
    'sample-definition.ts': `import type { ReactNode } from 'react'\nimport { tagIcon } from './sample-options'\n${definition}\nexport const icon = tagIcon\nexport type Node = ReactNode\n`,
  })
  const failures = report.failures.filter(
    (item) => item.rule === 'react-free-definition',
  )
  expect(failures).toHaveLength(1)
  expect(failures[0]?.domain).toBe('sample')
  expect(failures[0]?.message).toContain(
    './sample-options -> @phosphor-icons/react',
  )
})

test('parts-ids: a cell for an id the definition does not declare fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-parts.tsx': replace(
      parts,
      'owner: Cell }',
      'owner: Cell, ghost: Cell }',
    ),
  })
  expectFailure(report, 'parts-ids')
  expect(report.failures[0]?.message).toContain('cell ghost')
})

test('parts-ids: a declared column or icon with no part fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-parts.tsx': replace(
      replace(parts, ', owner: Cell }', ' }'),
      'icons: { owner: OwnerIcon }',
      'icons: {}',
    ),
  })
  expect(
    report.failures.map(({ domain, message }) => [domain, message]),
  ).toEqual([
    [
      'sample',
      'column owner of sample/sample-definition.ts (sampleDefinition) has no cell',
    ],
    [
      'sample',
      'icon owner of sample/sample-definition.ts (sampleDefinition):7 has no part in icons and is not a vocabulary icon',
    ],
  ])
  expectFailure(report, 'parts-ids')
})

test('parts-ids: a context key on one side only fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-views.ts': `import { sampleDefinition } from './sample-definition'\n\nexport const sampleViews = { main: sampleDefinition, archive: sampleDefinition } as const\n`,
    'sample-parts.tsx': `${parts}\nexport const sampleContextParts = { main: sampleParts, prospects: sampleParts }\n`,
  })
  const messages = report.failures
    .filter((item) => item.rule === 'parts-ids')
    .map(({ domain, message }) => `${domain}: ${message}`)
  expect(messages).toEqual([
    'sample: context prospects of sampleContextParts is not a context of sampleViews',
    'sample: context archive of sampleViews has no parts in sampleContextParts',
  ])
})

test('declares-in-block: a definition key spread over the default in the mount fails', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': replace(
      mount,
      'definition ?? sampleDefinition',
      'definition ?? { ...sampleDefinition, sorts: [] }',
    ),
  })
  expectFailure(report, 'declares-in-block')
  expect(rulesOf(report)).toEqual(['sample: declares-in-block'])
})

test('declares-in-block: extendCollection in a block file fails, reading groupings does not', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': `${replace(mount, 'definition ?? sampleDefinition', 'definition ?? extended')}
import { extendCollection } from '@tc96/patterns/collection/core'
const extended = extendCollection(sampleDefinition, { add: { columns: [] } } as never)
export const grouping = (view: { groupings?: object }) => ({ groupings: view.groupings })
`,
  })
  expect(rulesOf(report)).toEqual(['sample: declares-in-block'])
})

test('mounts-collection: a layout mounted directly fails', async () => {
  const report = await sample({
    ...conforming,
    'sample-cells.tsx': `import { DataTable } from '@tc96/patterns/data-table'\n/** <DataTable> in a comment is not a mount. */\nexport const Table = () => <DataTable {...({} as never)} />\n`,
  })
  expectFailure(report, 'mounts-collection')
  expect(report.failures).toHaveLength(1)
})

test('mounts-collection: a block that never mounts Collection fails', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': replace(
      mount,
      'return <Collection definition={definition ?? sampleDefinition} parts={sampleParts} />',
      'return definition ? <div /> : null',
    ),
  })
  expectFailure(report, 'mounts-collection')
})

test('accepts-definition: a block without a definition prop fails', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': replace(
      replace(mount, 'const { definition } = props', 'void props'),
      'definition ?? sampleDefinition',
      'sampleDefinition',
    ),
  })
  expect(rulesOf(report)).toEqual(['sample: accepts-definition'])
})

test('accepts-definition: a definition prop that never reaches Collection fails', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': replace(
      mount,
      'definition ?? sampleDefinition',
      'sampleDefinition',
    ),
  })
  expect(rulesOf(report)).toEqual(['sample: accepts-definition'])
})

test('a registered exception with a reason makes its domain and rule pass', async () => {
  const report = await sample({
    ...conforming,
    'sample.tsx': replace(
      mount,
      'definition ?? sampleDefinition',
      'sampleDefinition',
    ),
  })
  const excused = formatReport(
    report,
    readExceptions(
      JSON.stringify([
        {
          domain: 'sample',
          rule: 'accepts-definition',
          reason: 'kept on purpose',
        },
      ]),
    ),
  )
  expect(excused.ok).toBe(true)
  expect(excused.text).toContain(
    'sample: pass by exception (accepts-definition: kept on purpose)',
  )
  const otherRule = formatReport(
    report,
    readExceptions(
      JSON.stringify([
        { domain: 'sample', rule: 'parts-ids', reason: 'kept on purpose' },
      ]),
    ),
  )
  expect(otherRule.ok).toBe(false)
  expect(otherRule.text).toContain('sample: accepts-definition')
})

test('an exception with no reason, a duplicate, an unknown rule or invalid JSON is rejected', () => {
  const entry = { domain: 'sample', rule: 'parts-ids' }
  for (const list of [
    [{ ...entry, reason: '' }],
    [{ ...entry, reason: '   ' }],
    [entry],
  ]) {
    const { exceptions, problems } = readExceptions(JSON.stringify(list))
    expect(exceptions).toEqual([])
    expect(problems[0]).toContain(
      '(sample, parts-ids): rejected, an exception needs a reason',
    )
  }
  const duplicate = readExceptions(
    JSON.stringify([
      { ...entry, reason: 'kept' },
      { ...entry, reason: 'kept' },
    ]),
  )
  expect(duplicate.exceptions).toHaveLength(1)
  expect(duplicate.problems[0]).toContain('duplicate')
  expect(
    readExceptions(JSON.stringify([{ ...entry, rule: 'nope', reason: 'x' }]))
      .problems[0],
  ).toContain('unknown rule "nope"')
  expect(readExceptions('[{').problems[0]).toContain('invalid JSON')
  expect(
    formatReport({ domains: ['sample'], failures: [] }, readExceptions('[{'))
      .ok,
  ).toBe(false)
})
