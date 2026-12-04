import { expect, test } from 'bun:test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  findBrokenLinks,
  findFrontmatterProblems,
  findManifestProblems,
  findSkillViolations,
  findTerms,
} from './check-skills'

const rules = (source: string, checkout = true) =>
  findTerms('SKILL.md', source, { checkout }).map(({ rule }) => rule)

test('Storybook, a story and stories fail in any case', () => {
  expect(rules('Open Storybook')).toHaveLength(1)
  expect(rules('the story fixture')).toHaveLength(1)
  expect(rules('Two Stories here')).toHaveLength(1)
})

test('words that only contain story pass', () => {
  expect(rules('the history of the store')).toEqual([])
})

test('a command that needs a tc96-ui checkout fails', () => {
  expect(rules('bun run assembly:prompt login-6')).toEqual([
    '"assembly:prompt" needs a tc96-ui checkout; use the published CLI (tc96 add <item> --prompt)',
  ])
  expect(rules('bun <tc96-ui>/dist/cli/cli.js')).toHaveLength(2)
})

test('the checkout rule is off where the caller turns it off', () => {
  expect(rules('bun dist/cli/cli.js', false)).toEqual([])
  expect(rules('open storybook', false)).toHaveLength(1)
})

test('a relative link to a missing file fails, anchors and URLs pass', () => {
  const exists = (path: string) => path === 'skill/references/checklist.md'
  const broken = (text: string) =>
    findBrokenLinks('skill/SKILL.md', text, exists).map(({ rule }) => rule)
  expect(broken('[a](references/checklist.md#scoring)')).toEqual([])
  expect(broken('[a](https://example.com) [b](#rules)')).toEqual([])
  expect(broken('[a](references/missing.md)')).toEqual([
    'link to a missing file: references/missing.md',
  ])
})

test('the frontmatter names the folder and has a description', () => {
  const problems = (source: string) =>
    findFrontmatterProblems('skills/block-install/SKILL.md', source).map(
      ({ rule }) => rule,
    )
  expect(
    problems('---\nname: block-install\ndescription: Use when\n---\n# A'),
  ).toEqual([])
  expect(problems('# No frontmatter')).toEqual([
    'SKILL.md starts with a frontmatter block',
  ])
  expect(problems('---\nname: other\n---\n')).toEqual([
    'frontmatter name is the skill folder (block-install)',
    'frontmatter has a description',
  ])
})

test('the plugin manifest has a name, a description and a version', () => {
  expect(
    findManifestProblems('plugin.json', '{"name":"a","description":"b"}').map(
      ({ rule }) => rule,
    ),
  ).toEqual(['plugin.json has a version'])
})

test('evals keep the checkout rule off and the Storybook rule on', async () => {
  const root = await mkdtemp(join(tmpdir(), 'check-skills-'))
  try {
    await mkdir(join(root, '.claude-plugin'))
    await writeFile(
      join(root, '.claude-plugin/plugin.json'),
      '{"name":"a","description":"b","version":"0.1.0"}',
    )
    await mkdir(join(root, 'skills/demo/evals'), { recursive: true })
    await writeFile(
      join(root, 'skills/demo/SKILL.md'),
      '---\nname: demo\ndescription: Use when\n---\nRun tc96 add demo --prompt.\n',
    )
    await writeFile(
      join(root, 'skills/demo/evals/README.md'),
      'Build dist/cli first. Close Storybook.\n',
    )
    const found = await findSkillViolations(root)
    expect(found.map(({ file, line }) => [file, line])).toEqual([
      [join(root, 'skills/demo/evals/README.md'), 1],
    ])
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('the shipped plugin passes', async () => {
  expect(await findSkillViolations('packages/skills')).toEqual([])
})
