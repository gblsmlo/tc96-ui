import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import { storySnippets } from './story-component'
import { indexStatements, metaObjectOf, parseTsx } from './story-source'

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

function storyId(prefix: string, exportName: string) {
  const kind = prefix.split('/').map(sanitize).join('-')
  return `${kind}--${sanitize(startCase(exportName))}`
}

interface StoryEntry {
  exportName: string
  /** The `name` the sidebar shows, or the export name without one. */
  name: string
  title: string
}

function declaredName(initializer: ts.Expression | undefined) {
  const value =
    initializer && ts.isCallExpression(initializer)
      ? initializer.arguments[0]
      : initializer
  if (!value || !ts.isObjectLiteralExpression(value)) return undefined
  for (const property of value.properties)
    if (
      ts.isPropertyAssignment(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === 'name' &&
      ts.isStringLiteralLike(property.initializer)
    )
      return property.initializer.text
  return undefined
}

/** Every story of a stories file, read statically. */
function readStoryEntries(source: string): (StoryEntry & { id: string })[] {
  const sourceFile = parseTsx(source)
  const { declarations, meta: statement } = indexStatements(sourceFile)
  const meta = statement && metaObjectOf(statement, declarations)
  if (!meta) return []
  const metaText = (key: string) => {
    for (const property of meta.properties)
      if (
        ts.isPropertyAssignment(property) &&
        ts.isIdentifier(property.name) &&
        property.name.text === key &&
        ts.isStringLiteralLike(property.initializer)
      )
        return property.initializer.text
    return undefined
  }
  const title = metaText('title')
  if (title === undefined) return []
  const prefix = metaText('id') ?? title

  const ids: (StoryEntry & { id: string })[] = []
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
            id: storyId(prefix, declaration.name.text),
            exportName: declaration.name.text,
            name:
              declaredName(declaration.initializer) ?? declaration.name.text,
            title,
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
        id: storyId(prefix, statement.name.text),
        exportName: statement.name.text,
        name: statement.name.text,
        title,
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

export type IndexedStory = StoryEntry & { file: string }

const indexes = new Map<string, Map<string, IndexedStory>>()

export function storyIndex(directory: string) {
  const cached = indexes.get(directory)
  if (cached) return cached
  const index = new Map<string, IndexedStory>()
  for (const file of storyFiles(directory))
    for (const { id, ...story } of readStoryEntries(readFileSync(file, 'utf8')))
      index.set(id, { ...story, file })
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
