import { afterEach, expect, test } from 'bun:test'
import { rm } from 'node:fs/promises'
import { type CossRegistryItem, normalizeImports, resolveItems } from './coss'

const roots: string[] = []
afterEach(async () => {
  for (const root of roots.splice(0))
    await rm(root, { recursive: true, force: true })
})

const aliases = { ui: '@acme/ui', utils: '@acme/ui/lib/utils' }

function item(
  name: string,
  content = '',
  extra: Partial<CossRegistryItem> = {},
): CossRegistryItem {
  return {
    name,
    files: [{ path: `registry/default/ui/${name}.tsx`, content }],
    ...extra,
  }
}

test('rewrites the registry aliases to the given ones', () => {
  expect(
    normalizeImports(
      'import { cn } from "@/registry/default/lib/utils";\nimport { Spinner } from \'@/registry/default/ui/spinner\';',
      aliases,
    ),
  ).toBe(
    'import { cn } from "@acme/ui/lib/utils";\nimport { Spinner } from \'@acme/ui/spinner\';',
  )
  expect(
    normalizeImports(
      'import { a } from "@/registry/default/lib/composer-editor";\nimport { b } from "@/registry/default/hooks/use-media-query";',
      aliases,
    ),
  ).toBe(
    'import { a } from "@acme/ui/lib/composer-editor";\nimport { b } from "@acme/ui/hooks/use-media-query";',
  )
})

test('rewrites the repo aliases to the given ones', () => {
  expect(
    normalizeImports(
      'import { cn } from "@tc96/utils"\nimport { Spinner } from "@tc96/ui/spinner"',
      aliases,
    ),
  ).toBe(
    'import { cn } from "@acme/ui/lib/utils"\nimport { Spinner } from "@acme/ui/spinner"',
  )
})

test('follows registry dependencies and skips installed components', async () => {
  const registry: Record<string, CossRegistryItem> = {
    menu: item('menu', '', { registryDependencies: ['@coss/button'] }),
    select: item('select', '', {
      registryDependencies: ['@coss/button', '@coss/scroll-area'],
    }),
    button: item('button'),
    'scroll-area': item('scroll-area'),
  }
  const loaded: string[] = []
  const items = await resolveItems(
    ['@coss/select', '@coss/menu'],
    async (name) => {
      loaded.push(name)
      return registry[name] as CossRegistryItem
    },
    (name) => name === 'scroll-area',
  )
  expect(items.map(({ name }) => name)).toEqual(['button', 'menu', 'select'])
  expect(loaded.sort()).toEqual(['button', 'menu', 'select'])
})

test('rejects dependencies outside @ui and renamed items', async () => {
  await expect(
    resolveItems(
      ['https://example.test/r/button.json'],
      async () => item('button'),
      () => false,
    ),
  ).rejects.toThrow('Unsupported ui registry dependency')
  await expect(
    resolveItems(
      ['@coss/button'],
      async () => item('toggle'),
      () => false,
    ),
  ).rejects.toThrow('published as toggle')
})
