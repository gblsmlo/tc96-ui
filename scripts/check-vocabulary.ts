import { realpathSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'
import {
  accountTypeIcons,
  directionAppearance,
  domainStates,
  enVocabularyLabels,
  type PropertyLabelKey,
  paymentMethodIcons,
  propertyIcons,
} from '../packages/primitives/src/lib/vocabulary'
import { vocabulary as ptBRVocabulary } from '../packages/locales/src/pt-BR/vocabulary'
import { files } from './files'
import { fixedTextsOf } from './fixed-texts'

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

const roots = [
  'packages/primitives/src',
  'packages/patterns/src',
  'packages/blocks/src',
  'packages/core/src/helpers',
  'apps/storybook/src',
]
const componentRoots =
  /packages\/(?:blocks|native|patterns|primitives)\/src\/(?!.*(?:\/test\/|-fixtures\.|\.stories\.))/
const vocabularyFile = 'packages/primitives/src/lib/vocabulary.ts'
const exceptionsPath = 'scripts/vocabulary-exceptions.json'

export const reservedIcons = [
  'CellSignalHighIcon',
  'CellSignalLowIcon',
  'CellSignalMediumIcon',
  'ChartPieSliceIcon',
  'CircleDashedIcon',
  'CircleHalfIcon',
  'CircleHalfTiltIcon',
]

export const removedNames = [
  'attachmentTypeMeta',
  'priorityMeta',
  'propertyDisplayIcons',
  'workflowStatusMeta',
]

const iconNameOf = (icon: unknown) =>
  (icon as { displayName?: string }).displayName

export const vocabularyIconConcepts = new Map<string, string>(
  [
    ...Object.entries(propertyIcons).map(
      ([key, icon]) => [`propertyIcons.${key}`, icon] as const,
    ),
    ...Object.entries(accountTypeIcons).map(
      ([key, icon]) => [`accountTypeIcons.${key}`, icon] as const,
    ),
    ...Object.entries(paymentMethodIcons).map(
      ([key, icon]) => [`paymentMethodIcons.${key}`, icon] as const,
    ),
    ...Object.entries(directionAppearance).map(
      ([key, { icon }]) => [`directionAppearance.${key}`, icon] as const,
    ),
  ].flatMap(([concept, icon]) => {
    const name = iconNameOf(icon)
    return name ? [[name, concept] as const] : []
  }),
)

const vocabularyIconRoots = [
  'packages/blocks/src/data/finance/',
  'packages/blocks/src/data/legal/',
  'packages/blocks/src/data/shared/',
]

const stateAliases = ['no_action', 'settled', 'paid_after_cancel']

const stateKeys: readonly string[] = [...domainStates, ...stateAliases]

const stateTexts = [
  ...Object.values(ptBRVocabulary.state),
  ...Object.values(enVocabularyLabels.state),
]

const propertyTextsByKey = new Map<string, Set<string>>(
  (Object.keys(ptBRVocabulary.property) as PropertyLabelKey[]).map((key) => [
    key,
    new Set([ptBRVocabulary.property[key], enVocabularyLabels.property[key]]),
  ]),
)

const propertyTexts = new Set(
  [...propertyTextsByKey.values()].flatMap((texts) => [...texts]),
)

export const bannedTexts = [
  'Liquidado',
  'Outra conta',
  'Pagador',
  'Quitado',
  'Situação',
]

const columnLabelScope = /packages\/blocks\/src\/data\/(?:finance|legal)\//

const baseStatusKeys = [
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
]

const statusKeys = new Set(baseStatusKeys)

const strictStatusKeys = new Set([...baseStatusKeys, ...stateKeys])

const priorityKeys = new Set(['high', 'low', 'medium', 'none', 'urgent'])

const baseStatusTexts = [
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
]

const statusTexts = new Set(baseStatusTexts)

const strictStatusTexts = new Set([...baseStatusTexts, ...stateTexts])

interface Scope {
  keys: ReadonlySet<string>
  strict: boolean
  texts: ReadonlySet<string>
}

const looseScope: Scope = {
  keys: statusKeys,
  strict: false,
  texts: statusTexts,
}

const strictScope: Scope = {
  keys: strictStatusKeys,
  strict: true,
  texts: strictStatusTexts,
}

const strictRoots = [
  'packages/blocks/src/data/',
  'apps/storybook/src/blocks/data/finance/',
  'apps/storybook/src/blocks/data/legal/',
]

const scopeOf = (file: string) => {
  const path = file.replaceAll('\\', '/')
  return strictRoots.some((root) => path.includes(root))
    ? strictScope
    : looseScope
}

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

function isLabelsObject(node: ts.ObjectLiteralExpression, scope: Scope) {
  if (node.properties.length < 2) return false
  const entries: [string, string][] = []
  for (const property of node.properties) {
    if (!ts.isPropertyAssignment(property)) return false
    const key = keyOf(property.name)
    if (!key || !ts.isStringLiteral(property.initializer)) return false
    entries.push([key, property.initializer.text])
  }
  return (
    (entries.every(([key]) => scope.keys.has(key)) &&
      entries.every(([, text]) => scope.texts.has(text))) ||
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

function isVocabularyKey(
  key: string,
  node: ts.ObjectLiteralExpression,
  scope: Scope,
) {
  return (
    scope.keys.has(key) ||
    (priorityKeys.has(key) && hasPrioritySiblings(node, key))
  )
}

function isVocabularyLabel(
  key: string,
  label: string,
  node: ts.ObjectLiteralExpression,
  scope: Scope,
) {
  if (scope.keys.has(key)) return scope.texts.has(label)
  return (
    priorityKeys.has(key) &&
    priorityTexts.has(label) &&
    hasPrioritySiblings(node, key)
  )
}

function isPropertyLabel(file: string, name: string, text: string) {
  if (!propertyTexts.has(text)) return false
  if (propertyTextsByKey.get(name)?.has(text)) return true
  if (name === 'label') return true
  return columnLabelScope.test(file.replaceAll('\\', '/'))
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
  const scope = scopeOf(file)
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
    if (
      ts.isImportSpecifier(node) &&
      vocabularyIconRoots.some((root) =>
        file.replaceAll('\\', '/').includes(root),
      ) &&
      node.parent.parent.parent.moduleSpecifier
        .getText(sourceFile)
        .slice(1, -1) === '@phosphor-icons/react'
    ) {
      const imported = (node.propertyName ?? node.name).text
      const concept = vocabularyIconConcepts.get(imported)
      if (concept)
        report(node, `${imported} is the vocabulary icon of ${concept}`)
    }
    if (ts.isIdentifier(node) && removedNames.includes(node.text))
      report(node, `${node.text} moved to @tc96/primitives/lib/vocabulary`)
    if (ts.isObjectLiteralExpression(node)) {
      const tone =
        literalProperty(node, 'tone') ?? literalProperty(node, 'color')
      const key = optionKey(node)
      const label = literalProperty(node, 'label')
      if (tone && key && isVocabularyKey(key, node, scope))
        report(node, `the tone of '${key}' comes from the vocabulary`)
      else if (
        tone &&
        label &&
        (scope.texts.has(label) || priorityTexts.has(label))
      )
        report(node, `the tone of '${label}' comes from the vocabulary`)
      else if (isLabelsObject(node, scope))
        report(node, 'status and priority labels come from the vocabulary')
      else if (key && label && isVocabularyLabel(key, label, node, scope))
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
            isVocabularyLabel(name, property.initializer.text, node, scope)
          )
            report(property, `the label of '${name}' comes from the vocabulary`)
        }
      for (const property of scope.strict ? node.properties : []) {
        if (
          !ts.isPropertyAssignment(property) ||
          !ts.isStringLiteral(property.initializer)
        )
          continue
        const name = keyOf(property.name)
        const text = property.initializer.text
        if (bannedTexts.includes(text))
          report(property, `'${text}' is not a vocabulary term`)
        else if (name && isPropertyLabel(file, name, text))
          report(
            property,
            `the property label '${text}' comes from the vocabulary`,
          )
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
        (scope.keys.has(value) && scope.texts.has(label)) ||
        (priorityKeys.has(value) && priorityTexts.has(label))
      )
        report(node, `the option '${value}' comes from the vocabulary`)
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return found
}

export function findFixedTexts(
  file: string,
  source: string,
): VocabularyViolation[] {
  const path = file.replaceAll('\\', '/')
  if (!componentRoots.test(path) || !/(?<!\.test)\.tsx$/.test(path)) return []
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  return fixedTextsOf(sourceFile).map(({ node, text }) => ({
    file,
    line:
      sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line +
      1,
    rule: `the text '${text}' is fixed: read it from the labels or the provider`,
  }))
}

function canonical(file: string) {
  try {
    return realpathSync(file)
  } catch {
    return resolve(file)
  }
}

export function withoutExceptions(
  found: readonly VocabularyViolation[],
  exceptions: readonly VocabularyException[],
) {
  return found.filter(
    ({ file, rule }) =>
      !exceptions.some(
        (exception) =>
          canonical(exception.file) === canonical(file) &&
          rule.includes(exception.match),
      ),
  )
}

async function sourcesOf(directories: readonly string[]) {
  const sources = (await Promise.all(directories.map(files)))
    .flat()
    .filter((file) => /\.(?:ts|tsx)$/.test(file) && !file.endsWith('.d.ts'))
  return Promise.all(
    sources.map(async (file) => ({
      file,
      source: await readFile(file, 'utf8'),
    })),
  )
}

export async function findVocabularyViolations(
  directories: readonly string[],
  vocabulary: string,
) {
  return (await sourcesOf(directories))
    .filter(({ file }) => resolve(file) !== resolve(vocabulary))
    .flatMap(({ file, source }) => findInSource(file, source))
}

if (import.meta.main) {
  const exceptions = JSON.parse(
    await readFile(exceptionsPath, 'utf8'),
  ) as VocabularyException[]
  const found = withoutExceptions(
    [
      ...(await findVocabularyViolations(roots, vocabularyFile)),
      ...(await sourcesOf([...roots, 'packages/native/src'])).flatMap(
        ({ file, source }) => findFixedTexts(file, source),
      ),
    ],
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
