import { spawnSync } from 'node:child_process'
import { relative, sep } from 'node:path'
import { files } from './files'

const root = 'packages/patterns/src'
const folders = new Map<string, string[]>()

for (const file of await files(root)) {
  if (!/\.test\.tsx?$/.test(file)) continue
  const [folder] = relative(root, file).split(sep)
  // Bun matches a bare path as a substring; the ./ prefix selects one file.
  folders.set(folder, [...(folders.get(folder) ?? []), `./${file}`])
}

if (!folders.size) throw new Error(`no test files in ${root}`)

for (const tests of folders.values()) {
  const result = spawnSync(process.execPath, ['test', '--isolate', ...tests], {
    stdio: 'inherit',
  })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
