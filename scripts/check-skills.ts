import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { basename, dirname, join, relative, sep } from 'node:path'
import { files } from './files'

export interface SkillViolation {
  file: string
  line: number
  rule: string
}

const pluginRoot = 'packages/skills'

export const storybookTerms = /storybook|\bstor(?:y|ies)\b/i

export const checkoutTerms = [
  'assembly:prompt',
  'scripts/',
  'dist/cli',
  '<tc96-ui>',
]

const markdownLink = /\]\(([^)\s]+)\)/g

const linesOf = (source: string) => source.split('\n')

export function findTerms(
  file: string,
  source: string,
  options: { checkout: boolean },
): SkillViolation[] {
  return linesOf(source).flatMap((text, index) => {
    const found: SkillViolation[] = []
    const storybook = text.match(storybookTerms)
    if (storybook)
      found.push({
        file,
        line: index + 1,
        rule: `"${storybook[0]}": a consumer has no tc96-ui Storybook; call the code "the reference"`,
      })
    if (options.checkout)
      for (const term of checkoutTerms)
        if (text.includes(term))
          found.push({
            file,
            line: index + 1,
            rule: `"${term}" needs a tc96-ui checkout; use the published CLI (tc96 add <item> --prompt)`,
          })
    return found
  })
}

export function findBrokenLinks(
  file: string,
  source: string,
  exists: (path: string) => boolean,
): SkillViolation[] {
  return linesOf(source).flatMap((text, index) =>
    [...text.matchAll(markdownLink)].flatMap(([, target = '']) => {
      const path = target.split('#')[0] ?? ''
      if (!path || /^[a-z]+:/i.test(path)) return []
      return exists(join(dirname(file), path))
        ? []
        : [{ file, line: index + 1, rule: `link to a missing file: ${path}` }]
    }),
  )
}

export function findFrontmatterProblems(
  file: string,
  source: string,
): SkillViolation[] {
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---\n/)?.[1]
  if (frontmatter === undefined)
    return [{ file, line: 1, rule: 'SKILL.md starts with a frontmatter block' }]
  const field = (key: string) =>
    frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim()
  const folder = basename(dirname(file))
  const problems: SkillViolation[] = []
  if (field('name') !== folder)
    problems.push({
      file,
      line: 1,
      rule: `frontmatter name is the skill folder (${folder})`,
    })
  if (!field('description'))
    problems.push({ file, line: 1, rule: 'frontmatter has a description' })
  return problems
}

export function findManifestProblems(
  file: string,
  source: string,
): SkillViolation[] {
  const manifest = JSON.parse(source) as Record<string, unknown>
  return ['name', 'description', 'version']
    .filter((key) => typeof manifest[key] !== 'string' || !manifest[key])
    .map((key) => ({ file, line: 1, rule: `plugin.json has a ${key}` }))
}

const inEvals = (file: string, root: string) =>
  relative(join(root, 'skills'), file).split(sep).includes('evals')

export async function findSkillViolations(root: string) {
  const manifestPath = join(root, '.claude-plugin', 'plugin.json')
  const found: SkillViolation[] = []
  if (!existsSync(manifestPath))
    return [{ file: manifestPath, line: 1, rule: 'the plugin has a manifest' }]
  const manifest = await readFile(manifestPath, 'utf8')
  found.push(
    ...findManifestProblems(manifestPath, manifest),
    ...findTerms(manifestPath, manifest, { checkout: true }),
  )
  for (const file of await files(join(root, 'skills'))) {
    const source = await readFile(file, 'utf8')
    found.push(...findTerms(file, source, { checkout: !inEvals(file, root) }))
    if (file.endsWith('.md'))
      found.push(...findBrokenLinks(file, source, existsSync))
    if (basename(file) === 'SKILL.md')
      found.push(...findFrontmatterProblems(file, source))
  }
  return found
}

if (import.meta.main) {
  const found = await findSkillViolations(pluginRoot)
  for (const { file, line, rule } of found)
    console.error(`${file}:${line} ${rule}`)
  if (found.length) {
    console.error(`\n${found.length} skill violation(s)`)
    process.exit(1)
  }
  console.log('skills: ok')
}
