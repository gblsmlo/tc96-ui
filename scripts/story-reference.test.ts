import { afterEach, beforeEach, expect, test } from 'bun:test'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { storyIndex } from './story-reference'

let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'tc96-stories-'))
})

afterEach(() => rm(root, { recursive: true, force: true }))

test('the story ids follow the id of the meta over its title', async () => {
  await writeFile(
    join(root, 'notes.stories.tsx'),
    "const meta = { id: 'data-notes-dialog', title: 'Data/Notes' }\nexport default meta\nexport const Default = {}\n",
  )

  expect([...storyIndex(root).keys()]).toEqual(['data-notes-dialog--default'])
})

test('no two story files of the Storybook share a component id', () => {
  const stories = join(import.meta.dir, '../apps/storybook/src')
  const files = new Map<string, Set<string>>()
  for (const [id, { file }] of storyIndex(stories)) {
    const component = id.split('--')[0] ?? id
    files.set(
      component,
      (files.get(component) ?? new Set()).add(relative(stories, file)),
    )
  }

  expect(files.size).toBeGreaterThan(0)
  expect([...files].filter(([, shared]) => shared.size > 1)).toEqual([])
})
