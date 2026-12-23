import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  type BlockName,
  blockNames,
  blockSources,
} from '../packages/registry/src/manifest'
import { cli, createConsumer, installBlocks, saveReport } from './consumer'

// ADR 0016, phase 4: ui components and patterns come from the packed
// @tc96/ui, the CLI refuses them and installs blocks that import them from
// @tc96/ui/web.
const consumer = await createConsumer('consumer-registry')

const refused = ['checklist', 'button', 'chat-conversation']
for (const name of refused) {
  const result = cli(consumer, ['add', name])
  if (result.status === 0)
    throw new Error(`The CLI installed ${name}, which @tc96/ui publishes`)
  if (
    !result.stderr.includes('Add the package: bun add @tc96/ui') ||
    !result.stderr.includes("from '@tc96/ui/web'")
  )
    throw new Error(`The refusal of ${name} names no import:\n${result.stderr}`)
}

const folderOf = (name: BlockName) =>
  join(
    consumer.root,
    consumer.blocks,
    blockSources[name].replace(/^[^/]+\//, ''),
  )

// ADR 0020: a template brings the blocks of its pages and a guide, never a
// page, a route or a mock.
const template = 'templates/saas-crm/tasks'
const templateBlocks: BlockName[] = ['tasks-1', 'record-dialog-tasks-1']
const guide = cli(consumer, ['add', template, '--prompt'])
if (guide.status !== 0 || !guide.stdout.includes('`PageTasks` contains'))
  throw new Error(`${template} printed no guide:\n${guide.stderr}`)
for (const file of await installBlocks(consumer, [template]))
  if (/\/(?:pages|routes|mocks)\//.test(file) || file.includes('page-tasks'))
    throw new Error(`${template} wrote ${file}, which the consumer owns`)
for (const name of blockNames)
  if (
    existsSync(join(folderOf(name), 'index.ts')) !==
    templateBlocks.includes(name)
  )
    throw new Error(
      `${template} should install ${templateBlocks.join(' and ')} only; check ${name}`,
    )

const installed = await installBlocks(consumer, [...blockNames])
for (const name of blockNames)
  if (!existsSync(join(folderOf(name), 'index.ts')))
    throw new Error(`The CLI did not install ${name}`)
let importsFromPackage = 0
for (const file of installed)
  if ((await readFile(file, 'utf8')).includes("from '@tc96/ui/web'"))
    importsFromPackage += 1
if (!importsFromPackage)
  throw new Error('No installed block imports from @tc96/ui/web')
for (const leftover of ['packages/organisms', 'packages/patterns'])
  if (existsSync(join(consumer.root, leftover)))
    throw new Error(`The CLI wrote ${leftover}, which @tc96/ui provides`)
const manifest = JSON.parse(
  await readFile(join(consumer.root, 'package.json'), 'utf8'),
)
if (!manifest.dependencies['@tc96/ui'])
  throw new Error('The consumer lost its @tc96/ui dependency')

await saveReport('consumer-registry', {
  passed: true,
  refused,
  template,
  blocks: blockNames.length,
  installedFiles: installed.length,
  filesImportingTheWebEntry: importsFromPackage,
  blocksPath: consumer.blocks,
  helpersPath: consumer.helpers,
})
console.log(
  `Refused ${refused.join(', ')}; ${template} brought ${templateBlocks.join(' and ')}; installed ${blockNames.length} blocks (${installed.length} files, ${importsFromPackage} importing @tc96/ui/web) and they type-check against the packed @tc96/ui.`,
)
