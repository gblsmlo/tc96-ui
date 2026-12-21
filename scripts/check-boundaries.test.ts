import { afterEach, expect, test } from 'bun:test'
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const script = join(import.meta.dir, 'check-boundaries.ts')
const owners = [
  'packages/utils/src',
  'packages/registry/src',
  'packages/primitives/src/components',
  'packages/core/src/helpers',
  'packages/patterns/src',
  'packages/blocks/src',
]
let root = ''

async function workspace(sources: Record<string, string>) {
  root = await mkdtemp(join(tmpdir(), 'tc96-boundaries-'))
  await writeFile(join(root, 'tsconfig.json'), '{}')
  await mkdir(join(root, 'packages/primitives'), { recursive: true })
  await writeFile(
    join(root, 'packages/primitives/ui.manifest.json'),
    JSON.stringify({ items: { button: {} } }),
  )
  for (const owner of owners)
    await mkdir(join(root, owner), { recursive: true })
  for (const [path, content] of Object.entries(sources)) {
    await mkdir(dirname(join(root, path)), { recursive: true })
    await writeFile(join(root, path), content)
  }
  return spawnSync('bun', [script], { cwd: root, encoding: 'utf8' })
}

afterEach(() => rm(root, { recursive: true, force: true }))

test('lets patterns depend on ui', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { Button } from '@tc96/primitives/button'\n",
  })
  expect(result.status).toBe(0)
})

test('lets patterns depend on helpers', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { formatAmount } from '@tc96/core/helpers/format'\n",
    'packages/core/src/helpers/format.ts': 'export const formatAmount = 1\n',
  })
  expect(result.status).toBe(0)
})

test('rejects helpers depending on React or on another layer', async () => {
  const result = await workspace({
    'packages/core/src/helpers/format.ts':
      "import { useState } from 'react'\nimport { cn } from '@tc96/utils'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('helpers cannot depend on React or UI')
  expect(result.stderr).toContain('helpers cannot depend on utils')
})

test('lets core contracts stand on their own', async () => {
  const result = await workspace({
    'packages/core/src/contracts/button.ts':
      "export const buttonSizeNames = ['default'] as const\n",
    'packages/core/src/vocabulary.ts':
      "import { buttonSizeNames } from './contracts/button'\nexport const sizes = buttonSizeNames\n",
  })
  expect(result.status).toBe(0)
})

test('rejects core depending on React or React DOM', async () => {
  const result = await workspace({
    'packages/core/src/contracts/button.ts':
      "import type { ReactNode } from 'react'\nimport { createPortal } from 'react-dom'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'packages/core/src/contracts/button.ts: core cannot depend on React or UI',
  )
  expect(
    result.stderr.match(/core cannot depend on React or UI/g),
  ).toHaveLength(2)
})

test('rejects core depending on React Native', async () => {
  const result = await workspace({
    'packages/core/src/contracts/button.ts':
      "import { View } from 'react-native'\nimport * as Slot from '@rn-primitives/slot'\n",
  })
  expect(result.status).not.toBe(0)
  expect(
    result.stderr.match(/core cannot depend on React Native/g),
  ).toHaveLength(2)
  expect(result.stderr).not.toContain('core cannot depend on React or UI')
})

test('rejects core depending on primitives, patterns or blocks', async () => {
  const result = await workspace({
    'packages/core/src/contracts/button.ts':
      "import { Button } from '@tc96/primitives/button'\nimport { Kanban } from '@tc96/patterns'\nimport { page } from '@tc96/blocks/auth/login-1/login-1'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('core cannot depend on ui')
  expect(result.stderr).toContain('core cannot depend on patterns')
  expect(result.stderr).toContain('core cannot depend on blocks')
})

test('rejects ui depending on patterns', async () => {
  const result = await workspace({
    'packages/primitives/src/components/button.tsx':
      "import { Kanban } from '@tc96/patterns'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('ui cannot depend on patterns')
})

test('rejects imports of the removed elements layer', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { Text } from '@tc96/elements/text'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('patterns cannot depend on elements')
})

test('lets blocks depend on patterns and ui', async () => {
  const result = await workspace({
    'packages/blocks/src/a.tsx':
      "import { WidgetShell } from '@tc96/patterns'\nimport { Button } from '@tc96/primitives/button'\n",
  })
  expect(result.status).toBe(0)
})

test('rejects patterns depending on blocks', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { AppShellCollapsibleSidebar } from '@tc96/blocks/application/shell/app-shell-collapsible-sidebar'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('patterns cannot depend on blocks')
})

test('rejects blocks depending on the registry', async () => {
  const result = await workspace({
    'packages/blocks/src/a.ts':
      "import { patternNames } from '@tc96/registry'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('blocks cannot depend on registry')
})

test("lets a block depend on its own folder and its group's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx':
      "import { nav } from './nav'\nimport { labels } from '../shared/labels'\nexport const page = [nav, labels]\n",
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/nav.ts':
      'export const nav = []\n',
    'packages/blocks/src/application/shell/shared/labels.ts':
      'export const labels = {}\n',
  })
  expect(result.status).toBe(0)
})

test('treats a group folder with its own index as one block', async () => {
  const result = await workspace({
    'packages/blocks/src/data/legal/index.ts':
      "export { page } from './legal'\n",
    'packages/blocks/src/data/legal/legal.tsx':
      "import { rows } from './contexts/rows'\nimport { frame } from '../shared/grid/grid-frame'\nexport const page = [rows, frame]\n",
    'packages/blocks/src/data/legal/contexts/rows.ts':
      "import { labels } from '../labels'\nexport const rows = labels\n",
    'packages/blocks/src/data/legal/labels.ts': 'export const labels = {}\n',
    'packages/blocks/src/data/shared/grid/grid-frame.ts':
      'export const frame = {}\n',
  })
  expect(result.status).toBe(0)
})

test('rejects a single-block group depending on another block', async () => {
  const result = await workspace({
    'packages/blocks/src/data/legal/index.ts':
      "export { page } from './legal'\n",
    'packages/blocks/src/data/legal/legal.tsx':
      "import { other } from '../support/support-1/support-1'\nexport const page = other\n",
    'packages/blocks/src/data/support/support-1/support-1.tsx':
      'export const other = {}\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/data/support/support-1/support-1.tsx',
  )
})

test("lets a grouped block depend on its category's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/data/support/support-1/support-1.tsx':
      "import { frame } from '../../shared/grid/grid-frame'\nexport const page = frame\n",
    'packages/blocks/src/data/shared/grid/grid-frame.ts':
      "import { select } from '../properties/data-select'\nexport const frame = select\n",
    'packages/blocks/src/data/shared/properties/data-select.ts':
      'export const select = {}\n',
  })
  expect(result.status).toBe(0)
})

test("rejects a grouped block depending on another category's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx':
      "import { frame } from '../../../data/shared/grid/grid-frame'\nexport const page = frame\n",
    'packages/blocks/src/data/shared/grid/grid-frame.ts':
      'export const frame = {}\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/data/shared/grid/grid-frame.ts',
  )
})

test('rejects a block depending on another block of its group', async () => {
  const result = await workspace({
    'packages/blocks/src/application/shell/app-shell-floating-sidebar/app-shell-floating-sidebar.tsx':
      "import { page } from '../app-shell-collapsible-sidebar/app-shell-collapsible-sidebar'\nexport const next = page\n",
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx':
      'export const page = 1\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx',
  )
})

test("rejects a block depending on another group's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx':
      "import { labels } from '../../settings/shared/labels'\nexport const page = labels\n",
    'packages/blocks/src/application/settings/shared/labels.ts':
      'export const labels = {}\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/application/settings/shared/labels.ts',
  )
})

test("lets a block of a category without groups depend on its own folder and the category's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/auth/login-1/login-1.tsx':
      "import { fields } from './components/fields'\nimport { labels } from '../shared/lib/labels'\nexport const page = [fields, labels]\n",
    'packages/blocks/src/auth/login-1/components/fields.ts':
      "import { labels } from '../../shared/lib/labels'\nexport const fields = [labels]\n",
    'packages/blocks/src/auth/shared/lib/labels.ts':
      'export const labels = {}\n',
  })
  expect(result.status).toBe(0)
})

test('rejects a block of a category without groups depending on another block of it', async () => {
  const result = await workspace({
    'packages/blocks/src/auth/login-2/login-2.tsx':
      "import { page } from '../login-1/login-1'\nexport const next = page\n",
    'packages/blocks/src/auth/login-1/login-1.tsx': 'export const page = 1\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/auth/login-1/login-1.tsx',
  )
})

test('rejects a block of a category without groups depending on a nested file of another block', async () => {
  const result = await workspace({
    'packages/blocks/src/auth/login-2/components/form.tsx':
      "import { fields } from '../../login-1/components/fields'\nexport const form = fields\n",
    'packages/blocks/src/auth/login-1/components/fields.ts':
      'export const fields = []\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/auth/login-1/components/fields.ts',
  )
})

test("rejects a block of a category without groups depending on another category's shared", async () => {
  const result = await workspace({
    'packages/blocks/src/auth/login-1/login-1.tsx':
      "import { labels } from '../../application/shell/shared/labels'\nexport const page = labels\n",
    'packages/blocks/src/application/shell/shared/labels.ts':
      'export const labels = {}\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/application/shell/shared/labels.ts',
  )
})

test("rejects a grouped block depending on a category's shared without groups", async () => {
  const result = await workspace({
    'packages/blocks/src/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx':
      "import { labels } from '../../../auth/shared/labels'\nexport const page = labels\n",
    'packages/blocks/src/auth/shared/labels.ts': 'export const labels = {}\n',
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    'a block cannot depend on packages/blocks/src/auth/shared/labels.ts',
  )
})

test('rejects a ui import that is not in the ui manifest', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { Text } from '@tc96/primitives/text'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain(
    '@tc96/primitives/text is not in the ui manifest',
  )
})

test('rejects a workspace package importing the published @tc96/ui', async () => {
  const result = await workspace({
    'packages/patterns/src/a.ts':
      "import { Button } from '@tc96/ui/web/primitives/button'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('patterns cannot depend on @tc96/ui')
})

test('lets the package core entry re-export DOM-free core modules', async () => {
  const result = await workspace({
    'packages/ui/src/core/index.ts':
      "export * from '@tc96/core/vocabulary'\nexport * from '@tc96/core/helpers/date'\n",
  })
  expect(result.status).toBe(0)
})

test('rejects the package core entry depending on React, the DOM or web', async () => {
  const result = await workspace({
    'packages/ui/src/core/index.ts': [
      "export * from 'react'",
      "export * from '@tc96/core/helpers/clipboard'",
      "export * from '@tc96/primitives/button'",
      '',
    ].join('\n'),
  })
  expect(result.status).not.toBe(0)
  for (const message of [
    'package-core cannot depend on React or UI',
    'package-core cannot depend on the DOM',
    'package-core cannot depend on ui',
  ])
    expect(result.stderr).toContain(message)
})

test('rejects the package tokens entry depending on anything but themes', async () => {
  const result = await workspace({
    'packages/ui/src/tokens/index.ts':
      "export * from '@tc96/themes'\nexport * from '@tc96/core/vocabulary'\n",
  })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('package-tokens cannot depend on core')
  expect(result.stderr).not.toContain('package-tokens cannot depend on themes')
})

test('keeps @xyflow/react inside the flow canvas pattern', () => {
  const repository = join(import.meta.dir, '..')
  const offenders = ['packages/patterns/src', 'packages/blocks/src']
    .flatMap((folder) =>
      readdirSync(join(repository, folder), { recursive: true }).map((path) =>
        join(folder, String(path)),
      ),
    )
    .filter((path) => /\.(ts|tsx)$/.test(path))
    .filter((path) =>
      /['"]@xyflow\/react/.test(readFileSync(join(repository, path), 'utf8')),
    )
    .filter((path) => !path.startsWith('packages/patterns/src/flow/canvas/'))
  expect(offenders).toEqual([])
})
