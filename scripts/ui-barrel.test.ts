import { afterAll, expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { barrelCollisions, starExports } from './ui-barrel'
import { webBarrelModules, webBarrelPath } from './ui-package'

const fixtures = mkdtempSync(join(tmpdir(), 'tc96-ui-barrel-'))
afterAll(() => rmSync(fixtures, { recursive: true, force: true }))

test('the web barrel re-exports every web primitive and the patterns aggregate', () => {
  expect(starExports(webBarrelPath).sort()).toEqual(webBarrelModules().sort())
})

test('no two modules of the web barrel export the same name', () => {
  expect(barrelCollisions(webBarrelPath)).toEqual([])
}, 60_000)

test('reports a name two modules declare and ignores one module re-exported twice', () => {
  writeFileSync(join(fixtures, 'a.ts'), 'export const Button = 1\n')
  writeFileSync(join(fixtures, 'b.ts'), 'export const Button = 2\n')
  writeFileSync(join(fixtures, 'c.ts'), "export { Button } from './a'\n")
  const barrel = join(fixtures, 'index.ts')
  writeFileSync(
    barrel,
    "export * from './a'\nexport * from './b'\nexport * from './c'\n",
  )

  expect(barrelCollisions(barrel)).toEqual([
    { name: 'Button', modules: ['./a', './b'] },
  ])
})
