import { describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import ts from 'typescript'

import { enVocabularyLabels, ptBRVocabularyLabels } from '../../lib/vocabulary'

const patternDir = import.meta.dir
const vocabularyPath = resolve(patternDir, '../../lib/vocabulary')
const textsFile = join(patternDir, 'lib/resolve-collection-view-texts.ts')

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
  flatten(ptBRVocabularyLabels, new Set<string>()),
)

function isTestFile(path: string): boolean {
  const parts = relative(patternDir, path).split('/')
  return parts.includes('test') || /\.(test|type-test)\.tsx?$/.test(path)
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return /\.tsx?$/.test(entry.name) && !isTestFile(path) ? [path] : []
  })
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
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node)
    ) {
      if (vocabularyValues.has(node.text)) {
        report(node, `vocabulary text written as a literal: ${node.text}`)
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
    const retry = ptBRVocabularyLabels.viewStatus.retry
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

  test('the scan lets identifiers, ids and blank JSX through', () => {
    expect(
      offendersIn(
        'sample.tsx',
        [
          `import { x } from '@tc96/ui/lib/vocabulary'`,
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
        (statement.moduleSpecifier.text === '@tc96/ui/lib/vocabulary' ||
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
