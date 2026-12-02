import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readStoryEntries } from './check-composition'
import { storySnippets } from './story-component'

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
