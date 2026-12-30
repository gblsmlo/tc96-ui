import { expect, test } from 'bun:test'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import ts from 'typescript'

const patternsRoot = dirname(import.meta.dir)
const entry = join(import.meta.dir, 'composition/collection/collection.tsx')

const fileOf = (path: string) =>
  [path, `${path}.ts`, `${path}.tsx`, join(path, 'index.ts')].find(
    (file) => existsSync(file) && statSync(file).isFile(),
  )

/** The modules a file imports at run time before anything asks for them: no `import type`, no `import()`. */
function staticImportsOf(file: string): readonly string[] {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  return source.statements.flatMap((statement) => {
    if (!(
      ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)
    ))
      return []
    const specifier = statement.moduleSpecifier
    if (!specifier || !ts.isStringLiteral(specifier)) return []
    const clause = ts.isImportDeclaration(statement)
      ? statement.importClause
      : statement.exportClause
    const names =
      clause && ts.isImportClause(clause)
        ? clause.name
          ? undefined
          : clause.namedBindings
        : clause
    const typeOnly =
      (ts.isImportDeclaration(statement)
        ? statement.importClause?.isTypeOnly
        : statement.isTypeOnly) ||
      (names !== undefined &&
        (ts.isNamedImports(names) || ts.isNamedExports(names)) &&
        names.elements.length > 0 &&
        names.elements.every((element) => element.isTypeOnly))
    return typeOnly ? [] : [specifier.text]
  })
}

function firstLoadOf(start: string) {
  const files = new Set<string>()
  const packages = new Set<string>()
  const queue = [start]
  for (let file = queue.pop(); file !== undefined; file = queue.pop()) {
    if (files.has(file)) continue
    files.add(file)
    for (const specifier of staticImportsOf(file)) {
      if (!specifier.startsWith('.')) {
        packages.add(specifier)
        continue
      }
      const target = fileOf(join(dirname(file), specifier))
      if (target === undefined)
        throw new Error(`${file} imports ${specifier}, which does not exist.`)
      queue.push(target)
    }
  }
  return {
    files: [...files].map((file) => relative(patternsRoot, file)).sort(),
    packages: [...packages].sort(),
  }
}

const firstLoad = firstLoadOf(entry)
const loadedFrom = (folder: string) =>
  firstLoad.files.filter((file) => file.startsWith(`${folder}/`))

test('the dialogs of the sub-records are not in the first load', () => {
  expect(loadedFrom('checklist')).toEqual([])
  expect(loadedFrom('record-dialog')).toEqual([])
  expect(loadedFrom('record-group')).toEqual([])
})

test('a screen without the data grid or the calendar loads neither', () => {
  expect(loadedFrom('data-grid')).toEqual([])
  expect(loadedFrom('calendar-view')).toEqual([])
})

test('a table that does not reorder its rows loads no drag library', () => {
  expect(
    firstLoad.packages.filter((name) => name.startsWith('@dnd-kit/')),
  ).toEqual([])
})

test('the table engine loads with a table layout, not with the screen', () => {
  expect(firstLoad.files).not.toContain('data-table/use-data-table.ts')
  expect(firstLoad.files).not.toContain('data-table/data-table-features.ts')
})
