import { expect, it } from 'bun:test'

const drawn = new Bun.Glob('**/*-definition.ts')

it('gives every collection on screen a key of its own', async () => {
  const definitions = new Map<string, string[]>()
  for (const file of drawn.scanSync(import.meta.dir)) {
    if (file.includes('/shared/')) continue
    const module: Record<string, { key?: string; layouts?: unknown }> =
      await import(`./${file}`)
    for (const { key, layouts } of Object.values(module))
      if (key && layouts)
        definitions.set(key, [...(definitions.get(key) ?? []), file])
  }
  expect(definitions.size).toBeGreaterThan(0)
  expect([...definitions].filter(([, files]) => files.length > 1)).toEqual([])
})
