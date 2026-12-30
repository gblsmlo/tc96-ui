import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import ts from 'typescript'

const patternsRoot = dirname(dirname(import.meta.dir))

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

/** The files and the packages a pattern file brings before any `import()` runs. The path is relative to `packages/patterns/src`. */
export function firstLoadOf(entry: string) {
  const files = new Set<string>()
  const packages = new Set<string>()
  const queue = [join(patternsRoot, entry)]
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
