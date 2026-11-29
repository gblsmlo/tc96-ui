import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'
import { files } from './files'

export interface VocabularyViolation {
  file: string
  line: number
  rule: string
}

export interface VocabularyException {
  file: string
  match: string
  reason: string
}

const roots = ['packages/ui/src', 'apps/storybook/src']
const vocabularyFile = 'packages/ui/src/lib/vocabulary.ts'
const exceptionsPath = 'scripts/vocabulary-exceptions.json'

export const reservedIcons = [
  'CellSignalHighIcon',
  'CellSignalLowIcon',
  'CellSignalMediumIcon',
  'ChartPieSliceIcon',
  'CircleDashedIcon',
  'CircleHalfIcon',
]

export const removedNames = [
  'attachmentTypeMeta',
  'priorityMeta',
  'propertyDisplayIcons',
  'workflowStatusMeta',
]

const statusKeys = new Set([
  'backlog',
  'blocked',
  'canceled',
  'cancelled',
  'completed',
  'done',
  'in-progress',
  'in-review',
  'inProgress',
  'in_progress',
  'todo',
])

const priorityKeys = new Set(['high', 'low', 'medium', 'none', 'urgent'])

const statusTexts = new Set([
  'A fazer',
  'Backlog',
  'Blocked',
  'Bloqueada',
  'Bloqueado',
  'Cancelada',
  'Cancelado',
  'Canceled',
  'Cancelled',
  'Completed',
  'Concluída',
  'Concluído',
  'Done',
  'Em andamento',
  'Em revisão',
  'In Progress',
  'In progress',
  'In review',
  'To do',
  'Todo',
])

const priorityTexts = new Set([
  'Alta',
  'Baixa',
  'High',
  'Low',
  'Medium',
  'Média',
  'No priority',
  'Sem prioridade',
  'Urgent',
  'Urgente',
])

function keyOf(name: ts.PropertyName | undefined) {
  if (!name) return null
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null
}

function literalProperty(node: ts.ObjectLiteralExpression, name: string) {
  for (const property of node.properties)
    if (
      ts.isPropertyAssignment(property) &&
      keyOf(property.name) === name &&
      ts.isStringLiteral(property.initializer)
    )
      return property.initializer.text
  return null
}

function isLabelsObject(node: ts.ObjectLiteralExpression) {
  if (node.properties.length < 2) return false
  const entries: [string, string][] = []
  for (const property of node.properties) {
    if (!ts.isPropertyAssignment(property)) return false
    const key = keyOf(property.name)
    if (!key || !ts.isStringLiteral(property.initializer)) return false
    entries.push([key, property.initializer.text])
  }
  return (
    (entries.every(([key]) => statusKeys.has(key)) &&
      entries.every(([, text]) => statusTexts.has(text))) ||
    (entries.every(([key]) => priorityKeys.has(key)) &&
      entries.every(([, text]) => priorityTexts.has(text)))
  )
}

const priorityMarkers = new Set(['high', 'low', 'none', 'urgent'])

function hasPrioritySiblings(node: ts.ObjectLiteralExpression, key: string) {
  const option = literalProperty(node, 'value') ?? literalProperty(node, 'id')
  const siblings =
    option === key && ts.isArrayLiteralExpression(node.parent)
      ? node.parent.elements.map((element) =>
          ts.isObjectLiteralExpression(element)
            ? (literalProperty(element, 'value') ??
              literalProperty(element, 'id'))
            : null,
        )
      : ts.isPropertyAssignment(node.parent) &&
          ts.isObjectLiteralExpression(node.parent.parent) &&
          option === null
        ? node.parent.parent.properties.map((property) => keyOf(property.name))
        : node.properties.map((property) => keyOf(property.name))
  return siblings.some(
    (name) => name !== null && name !== key && priorityMarkers.has(name),
  )
}

function isVocabularyKey(key: string, node: ts.ObjectLiteralExpression) {
  return (
    statusKeys.has(key) ||
    (priorityKeys.has(key) && hasPrioritySiblings(node, key))
  )
}

function isVocabularyLabel(
  key: string,
  label: string,
  node: ts.ObjectLiteralExpression,
) {
  if (statusKeys.has(key)) return statusTexts.has(label)
  return (
    priorityKeys.has(key) &&
    priorityTexts.has(label) &&
    hasPrioritySiblings(node, key)
  )
}

function optionKey(node: ts.ObjectLiteralExpression) {
  const value = literalProperty(node, 'value') ?? literalProperty(node, 'id')
  if (value) return value
  const parent = node.parent
  return ts.isPropertyAssignment(parent) ? keyOf(parent.name) : null
}

export function findInSource(file: string, source: string) {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const found: VocabularyViolation[] = []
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
      ts.isImportSpecifier(node) &&
      reservedIcons.includes((node.propertyName ?? node.name).text)
    )
      report(node, `${node.name.text} is reserved to the vocabulary`)
    if (ts.isIdentifier(node) && removedNames.includes(node.text))
      report(node, `${node.text} moved to @tc96/ui/lib/vocabulary`)
    if (ts.isObjectLiteralExpression(node)) {
      const tone =
        literalProperty(node, 'tone') ?? literalProperty(node, 'color')
      const key = optionKey(node)
      const label = literalProperty(node, 'label')
      if (tone && key && isVocabularyKey(key, node))
        report(node, `the tone of '${key}' comes from the vocabulary`)
      else if (
        tone &&
        label &&
        (statusTexts.has(label) || priorityTexts.has(label))
      )
        report(node, `the tone of '${label}' comes from the vocabulary`)
      else if (isLabelsObject(node))
        report(node, 'status and priority labels come from the vocabulary')
      else if (key && label && isVocabularyLabel(key, label, node))
        report(node, `the option '${key}' comes from the vocabulary`)
      else
        for (const property of node.properties) {
          const name = ts.isPropertyAssignment(property)
            ? keyOf(property.name)
            : null
          if (
            name &&
            ts.isPropertyAssignment(property) &&
            ts.isStringLiteral(property.initializer) &&
            isVocabularyLabel(name, property.initializer.text, node)
          )
            report(property, `the label of '${name}' comes from the vocabulary`)
        }
    }
    if (
      ts.isArrayLiteralExpression(node) &&
      node.elements.length === 2 &&
      node.elements.every(ts.isStringLiteral)
    ) {
      const [value, label] = node.elements.map(
        (element) => (element as ts.StringLiteral).text,
      )
      if (
        (statusKeys.has(value) && statusTexts.has(label)) ||
        (priorityKeys.has(value) && priorityTexts.has(label))
      )
        report(node, `the option '${value}' comes from the vocabulary`)
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return found
}

export function withoutExceptions(
  found: readonly VocabularyViolation[],
  exceptions: readonly VocabularyException[],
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

export async function findVocabularyViolations(
  directories: readonly string[],
  vocabulary: string,
) {
  const sources = (await Promise.all(directories.map(files)))
    .flat()
    .filter(
      (file) =>
        /\.(?:ts|tsx)$/.test(file) &&
        !file.endsWith('.d.ts') &&
        resolve(file) !== resolve(vocabulary),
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
  ) as VocabularyException[]
  const found = withoutExceptions(
    await findVocabularyViolations(roots, vocabularyFile),
    exceptions,
  )
  for (const { file, line, rule } of found)
    console.error(`${file}:${line} ${rule}`)
  if (found.length) {
    console.error(`\n${found.length} vocabulary violation(s)`)
    process.exit(1)
  }
  console.log('vocabulary: ok')
}
