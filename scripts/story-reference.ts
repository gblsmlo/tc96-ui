import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import { storySnippets } from './story-component'

const startCase = (name: string) =>
  name
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/([A-Za-z])([0-9])/g, '$1 $2')
    .replace(/([0-9])([A-Za-z])/g, '$1 $2')

const sanitize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

function storyId(title: string, exportName: string) {
  const kind = title.split('/').map(sanitize).join('-')
  return `${kind}--${sanitize(startCase(exportName))}`
}

/** The id and export name of every story of a stories file, read statically. */
function readStoryEntries(
  file: string,
  source: string,
): { id: string; exportName: string }[] {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const unwrap = (expression: ts.Expression): ts.Expression =>
    ts.isSatisfiesExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isParenthesizedExpression(expression)
      ? unwrap(expression.expression)
      : expression
  const declarations = new Map<string, ts.Expression>()
  for (const statement of sourceFile.statements)
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name) && declaration.initializer)
          declarations.set(declaration.name.text, declaration.initializer)

  let meta: ts.Expression | undefined
  for (const statement of sourceFile.statements)
    if (ts.isExportAssignment(statement) && !statement.isExportEquals)
      meta = statement.expression
  if (meta) meta = unwrap(meta)
  if (meta && ts.isIdentifier(meta) && declarations.has(meta.text))
    meta = unwrap(declarations.get(meta.text) as ts.Expression)
  if (!meta || !ts.isObjectLiteralExpression(meta)) return []
  const titleProperty = meta.properties.find(
    (property): property is ts.PropertyAssignment =>
      ts.isPropertyAssignment(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === 'title',
  )
  if (
    !titleProperty ||
    !(
      ts.isStringLiteral(titleProperty.initializer) ||
      ts.isNoSubstitutionTemplateLiteral(titleProperty.initializer)
    )
  )
    return []
  const title = titleProperty.initializer.text

  const ids: { id: string; exportName: string }[] = []
  for (const statement of sourceFile.statements) {
    if (
      ts.isVariableStatement(statement) &&
      ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
    )
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name))
          ids.push({
            id: storyId(title, declaration.name.text),
            exportName: declaration.name.text,
          })
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name &&
      ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
      !ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword)
    )
      ids.push({
        id: storyId(title, statement.name.text),
        exportName: statement.name.text,
      })
  }
  return ids
}

const storyFiles = (directory: string): string[] =>
  existsSync(directory)
    ? readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const path = join(directory, entry.name)
        if (entry.isDirectory()) return storyFiles(path)
        return entry.name.endsWith('.stories.tsx') ? [path] : []
      })
    : []

const indexes = new Map<
  string,
  Map<string, { exportName: string; file: string }>
>()

function storyIndex(directory: string) {
  const cached = indexes.get(directory)
  if (cached) return cached
  const index = new Map<string, { exportName: string; file: string }>()
  for (const file of storyFiles(directory))
    for (const { id, exportName } of readStoryEntries(
      file,
      readFileSync(file, 'utf8'),
    ))
      index.set(id, { exportName, file })
  indexes.set(directory, index)
  return index
}

/**
 * The code `story:source` prints for a story, read statically from the stories under a folder.
 * @param fallback a wider folder searched when the story is not under `directory`.
 * @returns undefined when no stories file under either folder declares that id.
 */
export function storyReference(
  directory: string,
  storyId: string,
  fallback?: string,
) {
  const story =
    storyIndex(directory).get(storyId) ??
    (fallback ? storyIndex(fallback).get(storyId) : undefined)
  if (!story) return undefined
  const [code = ''] = storySnippets(
    readFileSync(story.file, 'utf8'),
    [story.exportName],
    story.file,
  )
  return code
}

/** The relative imports left in a reference, which a consumer cannot resolve. */
export const localImports = (code: string) =>
  code.match(/from\s+['"]\.{1,2}\/[^'"]+['"]/g) ?? []
