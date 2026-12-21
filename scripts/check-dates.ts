import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'
import { files } from './files'

export interface DateViolation {
  file: string
  line: number
  rule: string
}

export interface DateException {
  file: string
  match: string
  reason: string
}

const roots = [
  'packages/primitives/src',
  'packages/blocks/src',
  'apps/storybook/src',
]
const helpersDirectory = 'packages/core/src/helpers'
const exceptionsPath = 'scripts/date-exceptions.json'

export const formatterConstructors = ['DateTimeFormat', 'RelativeTimeFormat']

export const localeMethods = ['toLocaleDateString', 'toLocaleTimeString']

export const removedNames = [
  'formatDateTime',
  'formatLongDate',
  'formatMediumDate',
  'formatNumericDate',
  'formatShortDate',
  'formatTimeOfDay',
  'formatWeekdayAndDay',
]

const replacement = 'formatDate from @tc96/core/helpers/date'

export function findInSource(file: string, source: string) {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const found: DateViolation[] = []
  const report = (node: ts.Node, rule: string) =>
    found.push({
      file,
      line:
        sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
          .line + 1,
      rule,
    })
  const visit = (node: ts.Node) => {
    if (
      ts.isPropertyAccessExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'Intl' &&
      formatterConstructors.includes(node.name.text)
    )
      report(node, `Intl.${node.name.text} is built only in ${replacement}`)
    if (
      ts.isPropertyAccessExpression(node) &&
      localeMethods.includes(node.name.text)
    )
      report(node, `${node.name.text} is replaced by ${replacement}`)
    if (ts.isIdentifier(node) && removedNames.includes(node.text))
      report(node, `${node.text} is replaced by ${replacement}`)
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return found
}

export function withoutExceptions(
  found: readonly DateViolation[],
  exceptions: readonly DateException[],
) {
  return found.filter(
    ({ file, rule }) =>
      !exceptions.some(
        (exception) =>
          resolve(exception.file) === resolve(file) &&
          rule.includes(exception.match),
      ),
  )
}

export async function findDateViolations(
  directories: readonly string[],
  helpers: string,
) {
  const sources = (await Promise.all(directories.map(files)))
    .flat()
    .filter(
      (file) =>
        /\.(?:ts|tsx)$/.test(file) &&
        !file.endsWith('.d.ts') &&
        !resolve(file).startsWith(`${resolve(helpers)}/`),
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
  ) as DateException[]
  const found = withoutExceptions(
    await findDateViolations(roots, helpersDirectory),
    exceptions,
  )
  for (const { file, line, rule } of found)
    console.error(`${file}:${line} ${rule}`)
  if (found.length) {
    console.error(`\n${found.length} date violation(s)`)
    process.exit(1)
  }
  console.log('dates: ok')
}
