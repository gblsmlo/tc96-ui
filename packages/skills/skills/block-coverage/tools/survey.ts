import { readdir, readFile } from 'node:fs/promises'
import { join, resolve, sep } from 'node:path'

type Shape = Record<string, unknown>

const isShape = (value: unknown): value is Shape =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const idsOf = (value: unknown): string[] => {
  if (Array.isArray(value))
    return value.map((item) => String(isShape(item) ? item.id : item))
  if (isShape(value)) return Object.keys(value).filter((key) => value[key])
  return []
}

const definitionParts = {
  layout: 'layouts',
  column: 'columns',
  sort: 'sorts',
  filter: 'filters',
  grouping: 'groupings',
  action: 'actions',
  edit: 'edits',
  event: 'events',
}

const definitionFlags = ['create', 'savePreference', 'pagination']

/** `items` names one view per id; the other keys turn a view on. */
const viewsOf = (views: unknown) =>
  isShape(views)
    ? idsOf(views).flatMap((key) =>
        key === 'items' ? idsOf(views.items) : [key],
      )
    : []

const definitionItems = (definition: Shape) => [
  ...new Set(viewsOf(definition.views).map((id) => `view ${id}`)),
  ...Object.entries(definitionParts).flatMap(([name, key]) =>
    idsOf(definition[key]).map((id) => `${name} ${id}`),
  ),
  ...definitionFlags.filter((key) => definition[key]),
]

/** A dialog lists its groups only to place properties already counted, so only groups keyed by id have items. */
const groupsOf = (groups: unknown): [string, Shape][] =>
  Object.entries(isShape(groups) ? groups : {}).flatMap(([id, group]) =>
    isShape(group) ? [[id, group] satisfies [string, Shape]] : [],
  )

const propertiesOf = ({ properties }: Shape) =>
  isShape(properties) && 'properties' in properties
    ? properties.properties
    : properties

const schemaItems = (schema: Shape) => [
  ...(schema.headline ? ['headline'] : []),
  ...idsOf(propertiesOf(schema)).map((id) => `property ${id}`),
  ...idsOf(schema.fields).map((id) => `field ${id}`),
  ...groupsOf(schema.groups).flatMap(([group, value]) => {
    const fields = idsOf(value.fields)
    return fields.length
      ? fields.map((id) => `field ${group}.${id}`)
      : [`list ${group}`]
  }),
]

const itemsOf = (value: unknown) => {
  if (!isShape(value)) return []
  return Array.isArray(value.columns)
    ? definitionItems(value)
    : schemaItems(value)
}

async function inventory(paths: readonly string[]) {
  for (const path of paths) {
    const module = (await import(resolve(path))) as Shape
    const found = Object.entries(module).flatMap(([name, value]) => {
      const items = itemsOf(value)
      return items.length ? [{ items, name }] : []
    })
    if (!found.length) {
      console.error(`${path}: unknown shape; list its items by reading it`)
      process.exitCode = 1
    }
    for (const { items, name } of found)
      console.log(
        `${name}: ${items.length} items\n${items.map((item) => `  ${item}`).join('\n')}`,
      )
  }
}

const blockImport =
  /import\s+\{([^}]*)\}\s+from\s+['"][^'"]*\/blocks\/[^'"]*['"]/g
const inPage = /(^|\/)(pages|routes)\/|(^|[/-])page\.tsx$/
const skipped =
  /(^|\/)(node_modules|dist|test|tests|__tests__)\/|\.(test|spec|d)\.tsx?$/

/** The components a file imports from a block, by the name it renders them with. */
const importedBlocks = (source: string) =>
  [...source.matchAll(blockImport)].flatMap(([, names = '']) =>
    names
      .split(',')
      .map((name) => name.trim())
      .filter((name) => /^[A-Z]/.test(name))
      .map((name) => {
        const [block = name, local = block] = name.split(/\s+as\s+/)
        return { block, local }
      }),
  )

async function usage(root: string) {
  const files = (await readdir(root, { recursive: true }))
    .map((file) => file.split(sep).join('/'))
    .filter((file) => file.endsWith('.tsx') && !skipped.test(file))
    .sort()
  const rendered = new Map<string, string[]>()
  for (const file of files) {
    const source = await readFile(join(root, file), 'utf8')
    for (const { block, local } of importedBlocks(source)) {
      const tag = new RegExp(`<${local}(?![\\w.])`)
      const lines = source
        .split('\n')
        .flatMap((text, index) => (tag.test(text) ? [index + 1] : []))
      if (!lines.length) continue
      rendered.set(block, [
        ...(rendered.get(block) ?? []),
        `${file}:${lines.join(',')}`,
      ])
    }
  }
  const all = [...rendered].flatMap(([block, places]) =>
    places.map((place) => ({ block, place })),
  )
  const direct = all.filter(({ place }) => inPage.test(place))
  const print = (title: string, rows: typeof all) =>
    console.log(
      [title, ...rows.map(({ block, place }) => `  ${block}  ${place}`)].join(
        '\n',
      ),
    )
  console.log(`${rendered.size} blocks rendered in ${all.length} files`)
  print(`rendered by a page or a route: ${direct.length}`, direct)
  print(
    `rendered by a component: ${all.length - direct.length}`,
    all.filter(({ place }) => !inPage.test(place)),
  )
}

const [command, ...paths] = process.argv.slice(2)
if (command === 'inventory' && paths.length) await inventory(paths)
else if (command === 'usage' && paths[0]) await usage(resolve(paths[0]))
else {
  console.error(
    'survey.ts inventory <definition or schema file>... | usage <source folder>',
  )
  process.exit(1)
}
