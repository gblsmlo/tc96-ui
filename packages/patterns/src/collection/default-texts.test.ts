import { describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import ts from 'typescript'

import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { testVocabulary } from '../locale/test/vocabulary'

const patternDir = import.meta.dir
const vocabularyPath = resolve(
  patternDir,
  '../../../primitives/src/lib/vocabulary',
)
const textsFile = join(patternDir, 'lib/resolve-collection-texts.ts')

function flatten(value: unknown, into: Set<string>): Set<string> {
  if (typeof value === 'string') {
    if (value.trim() !== '') into.add(value)
  } else if (typeof value === 'object' && value !== null) {
    for (const child of Object.values(value)) flatten(child, into)
  }
  return into
}

const vocabularyValues = flatten(
  enVocabularyLabels,
  flatten(testVocabulary, new Set<string>()),
)

function isTestFile(path: string): boolean {
  const parts = relative(patternDir, path).split('/')
  return parts.includes('test') || /\.(test|type-test)\.tsx?$/.test(path)
}

const toolbarPiecesAndStore = new Set(['shared', 'store'])

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory())
      return dir === patternDir && toolbarPiecesAndStore.has(entry.name)
        ? []
        : sourceFiles(path)
    return /\.tsx?$/.test(entry.name) && !isTestFile(path) ? [path] : []
  })
}

const jsxTextProps = new Set([
  'title',
  'description',
  'label',
  'aria-label',
  'placeholder',
])

const sentenceLike = /[A-Z][a-z]+ /

function jsxStringOf(
  initializer: ts.JsxAttributeValue | undefined,
): string | undefined {
  if (initializer === undefined) return undefined
  if (ts.isStringLiteral(initializer)) return initializer.text
  if (!ts.isJsxExpression(initializer) || !initializer.expression) {
    return undefined
  }
  const { expression } = initializer
  return ts.isStringLiteral(expression) ||
    ts.isNoSubstitutionTemplateLiteral(expression)
    ? expression.text
    : undefined
}

function offendersIn(fileName: string, text: string): string[] {
  const kind = fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  const source = ts.createSourceFile(
    fileName,
    text,
    ts.ScriptTarget.Latest,
    true,
    kind,
  )
  const found: string[] = []
  const report = (node: ts.Node, what: string) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source))
    found.push(`${fileName}:${line + 1} ${what}`)
  }
  const visit = (node: ts.Node) => {
    if (
      ts.isImportDeclaration(node) ||
      ts.isExportDeclaration(node) ||
      ts.isLiteralTypeNode(node)
    ) {
      return
    }
    if (
      ts.isJsxAttribute(node) &&
      jsxTextProps.has(node.name.getText(source))
    ) {
      const text = jsxStringOf(node.initializer)
      if (text !== undefined && text.trim() !== '') {
        report(node, `string in the ${node.name.getText(source)} prop: ${text}`)
      }
    }
    if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node)
    ) {
      if (vocabularyValues.has(node.text)) {
        report(node, `vocabulary text written as a literal: ${node.text}`)
      } else if (sentenceLike.test(node.text)) {
        report(node, `sentence written as a literal: ${node.text}`)
      }
    } else if (ts.isJsxText(node) && node.text.trim() !== '') {
      report(node, `JSX text: ${node.text.trim()}`)
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

describe('default texts come from the vocabulary', () => {
  test('the scan flags a vocabulary literal, a template head and JSX text', () => {
    const retry = testVocabulary.viewStatus.retry
    const offenders = offendersIn(
      'sample.tsx',
      [
        `const a = '${retry}'`,
        `const b = \`${retry}\``,
        `const c = \`${retry}\${x}\``,
        'const d = <p>Hello there</p>',
      ].join('\n'),
    )
    expect(offenders).toHaveLength(4)
    expect(offenders.some((line) => line.includes('JSX text'))).toBe(true)
  })

  test('the scan flags a sentence that is not in the vocabulary', () => {
    const offenders = offendersIn(
      'sample.ts',
      [
        `const a = 'Algo deu errado ao carregar'`,
        `const b = \`Nothing here yet\``,
        `const c = \`Something went wrong \${x}\``,
      ].join('\n'),
    )
    expect(offenders).toHaveLength(3)
    expect(
      offenders.every((line) => line.includes('sentence written as a literal')),
    ).toBe(true)
  })

  test('the scan flags a string passed to a text prop of JSX', () => {
    const offenders = offendersIn(
      'sample.tsx',
      [
        'const a = <Surface title="ok" />',
        `const b = <Surface description={'ok'} />`,
        'const c = <Surface label={`ok`} />',
        'const d = <Surface aria-label="ok" />',
        'const e = <Input placeholder="ok" />',
      ].join('\n'),
    )
    expect(offenders).toHaveLength(5)
    expect(offenders.every((line) => line.includes('prop:'))).toBe(true)
  })

  test('the scan lets a text prop take a value and other props take strings', () => {
    expect(
      offendersIn(
        'sample.tsx',
        [
          'const a = <Surface title={texts.title} label={label} />',
          `const b = <Surface data-slot="surface" variant="outline" />`,
          'const c = <Surface title="" />',
        ].join('\n'),
      ),
    ).toEqual([])
  })

  test('the scan does not read type-level literals, which are compile messages', () => {
    expect(
      offendersIn(
        'sample.ts',
        'type Fail = Error<"must be a grouping id here">',
      ),
    ).toEqual([])
  })

  test('the scan does not read import and export specifiers', () => {
    expect(
      offendersIn(
        'sample.ts',
        [
          `import { x } from '@tc96/primitives/Some Path/'`,
          `export { y } from './Some Module/'`,
        ].join('\n'),
      ),
    ).toEqual([])
  })

  test('the scan lets identifiers, ids and blank JSX through', () => {
    expect(
      offendersIn(
        'sample.tsx',
        [
          `import { x } from '@tc96/primitives/lib/vocabulary'`,
          `const a = 'saved:'`,
          `const b = \`saved:\${id}\``,
          'const c = <div>\n  <span>{label}</span>\n</div>',
        ].join('\n'),
      ),
    ).toEqual([])
  })

  test('no non-test source of the pattern writes a default text', () => {
    const files = sourceFiles(patternDir)
    expect(files.length).toBeGreaterThan(0)
    const offenders = files.flatMap((file) =>
      offendersIn(relative(patternDir, file), readFileSync(file, 'utf8')),
    )
    expect(offenders).toEqual([])
  })

  test('the texts resolver imports the vocabulary', () => {
    const source = ts.createSourceFile(
      textsFile,
      readFileSync(textsFile, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    )
    const fromVocabulary = source.statements.filter(
      (statement): statement is ts.ImportDeclaration =>
        ts.isImportDeclaration(statement) &&
        ts.isStringLiteral(statement.moduleSpecifier) &&
        (statement.moduleSpecifier.text === '@tc96/primitives/lib/vocabulary' ||
          resolve(dirname(textsFile), statement.moduleSpecifier.text) ===
            vocabularyPath),
    )
    const readsValues = fromVocabulary.some((statement) => {
      const clause = statement.importClause
      if (!clause || clause.isTypeOnly) return false
      const named = clause.namedBindings
      if (!named || !ts.isNamedImports(named)) return true
      return named.elements.some((element) => !element.isTypeOnly)
    })
    expect(readsValues).toBe(true)
  })
})
