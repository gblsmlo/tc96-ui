import { type Dirent, realpathSync, statSync } from 'node:fs'
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

export function isDirectoryEntry(entry: Dirent, path: string) {
  if (entry.isDirectory()) return true
  if (!entry.isSymbolicLink()) return false
  try {
    return statSync(path).isDirectory()
  } catch {
    return false
  }
}

async function collect(
  directory: string,
  seen: Set<string>,
): Promise<string[]> {
  let real: string
  try {
    real = realpathSync(directory)
  } catch {
    return []
  }
  if (seen.has(real)) return []
  seen.add(real)
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name)
      return isDirectoryEntry(entry, path) ? collect(path, seen) : [path]
    }),
  )
  return nested.flat()
}

export async function files(directory: string): Promise<string[]> {
  return (await collect(directory, new Set())).sort()
}
