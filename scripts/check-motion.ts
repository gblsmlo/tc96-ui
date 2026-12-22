import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { files } from './files'

export interface MotionViolation {
  file: string
  line: number
  match: string
  rule: string
}

export interface MotionException {
  file: string
  match: string
  reason: string
}

const roots = [
  'packages/primitives/src',
  'packages/patterns/src',
  'packages/blocks/src',
]
const exceptionsPath = 'scripts/motion-exceptions.json'

const rules: { pattern: RegExp; rule: string }[] = [
  {
    pattern: /(?<![\w-])z-(?:[5-9]\d|\d{3,})(?![\w-])/g,
    rule: 'a layer from 50 up reads z-overlay or z-toast',
  },
  {
    pattern: /(?<![\w-])-?z-\[[^\]\s]+\]/g,
    rule: 'a z-index reads z-overlay, z-toast or a local value from 0 to 40',
  },
  {
    pattern: /(?<![\w-])duration-(?:[1-9]\d*|\[[^\]\s]+\])(?![\w-])/g,
    rule: 'a duration reads duration-fast, -normal, -medium or -slow',
  },
  {
    pattern: /(?<![\w-])ease-\[[^\]\s]+\]/g,
    rule: 'an easing reads ease-out, ease-in, ease-in-out or ease-spring',
  },
]

export function findInSource(file: string, source: string) {
  const found: MotionViolation[] = []
  source.split('\n').forEach((text, index) => {
    for (const { pattern, rule } of rules)
      for (const [match] of text.matchAll(pattern))
        found.push({ file, line: index + 1, match, rule })
  })
  return found
}

export function withoutExceptions(
  found: readonly MotionViolation[],
  exceptions: readonly MotionException[],
) {
  return found.filter(
    ({ file, match }) =>
      !exceptions.some(
        (exception) =>
          resolve(exception.file) === resolve(file) &&
          exception.match === match,
      ),
  )
}

export async function findMotionViolations(directories: readonly string[]) {
  const sources = (await Promise.all(directories.map(files)))
    .flat()
    .filter(
      (file) =>
        file.endsWith('.tsx') &&
        !file.endsWith('.test.tsx') &&
        !file.endsWith('.stories.tsx'),
    )
  const found = await Promise.all(
    sources.map(async (file) =>
      findInSource(file, await readFile(file, 'utf8')),
    ),
  )
  return found.flat()
}

if (import.meta.main) {
  const exceptions = JSON.parse(
    await readFile(exceptionsPath, 'utf8'),
  ) as MotionException[]
  const found = withoutExceptions(await findMotionViolations(roots), exceptions)
  for (const { file, line, match, rule } of found)
    console.error(`${file}:${line} ${match}: ${rule}`)
  if (found.length) {
    console.error(`\n${found.length} motion or layer violation(s)`)
    process.exit(1)
  }
  console.log('motion: ok')
}
