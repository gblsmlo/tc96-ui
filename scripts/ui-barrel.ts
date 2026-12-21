import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'

/** The modules a barrel re-exports with `export * from`, in source order. */
export function starExports(barrel: string) {
  const source = ts.createSourceFile(
    barrel,
    readFileSync(barrel, 'utf8'),
    ts.ScriptTarget.Latest,
  )
  return source.statements.flatMap((statement) =>
    ts.isExportDeclaration(statement) &&
    !statement.exportClause &&
    statement.moduleSpecifier &&
    ts.isStringLiteral(statement.moduleSpecifier)
      ? [statement.moduleSpecifier.text]
      : [],
  )
}

/**
 * Names that two modules of a barrel export as different declarations. ES
 * modules leave an ambiguous `export *` name out of the barrel without an
 * error, so a consumer would silently lose it.
 */
export function barrelCollisions(barrel: string, tsconfig = 'tsconfig.json') {
  const configuration = ts.readConfigFile(tsconfig, ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(
    configuration.config,
    ts.sys,
    resolve('.'),
  )
  const file = resolve(barrel)
  const program = ts.createProgram({
    rootNames: [file],
    options: { ...options, noEmit: true },
  })
  const checker = program.getTypeChecker()
  const owners = new Map<string, Map<ts.Symbol, string>>()
  for (const specifier of starExports(file)) {
    const target = ts.resolveModuleName(specifier, file, options, ts.sys)
      .resolvedModule?.resolvedFileName
    const module = target && program.getSourceFile(target)
    const symbol = module && checker.getSymbolAtLocation(module)
    if (!symbol) throw new Error(`${barrel}: cannot resolve ${specifier}`)
    for (const exported of checker.getExportsOfModule(symbol)) {
      if (exported.name === 'default') continue
      const original =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported
      const byDeclaration = owners.get(exported.name) ?? new Map()
      if (!byDeclaration.has(original)) byDeclaration.set(original, specifier)
      owners.set(exported.name, byDeclaration)
    }
  }
  return [...owners]
    .filter(([, byDeclaration]) => byDeclaration.size > 1)
    .map(([name, byDeclaration]) => ({
      name,
      modules: [...byDeclaration.values()].sort(),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}
