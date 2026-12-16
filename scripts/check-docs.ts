import { existsSync, realpathSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import ts from 'typescript'
import { isDirectoryEntry } from './files'

export interface DocsViolation {
  file: string
  line: number
  rule: string
  message: string
}

export interface DocsException {
  file: string
  rule: string
  reason: string
  name?: string
}

const formatRoots = [
  'apps/storybook/src/primitives',
  'apps/storybook/src/patterns',
  'apps/storybook/src/blocks',
]
const blocksDirectory = 'packages/ui/src/blocks'
const componentsDirectory = 'packages/ui/src/components'
const manifestPath = 'packages/ui/ui.manifest.json'
const exceptionsPath = 'scripts/docs-format-exceptions.json'

export const legacyFiles = [
  'playground.stories.tsx',
  'layouts.stories.tsx',
  'behavior.stories.tsx',
  'usages.stories.tsx',
  'stories.stories.tsx',
  'variants.stories.tsx',
  'api-reference.mdx',
  'api-reference.stories.tsx',
]

export const primitiveGroupFiles = [
  'variants.stories.tsx',
  'sizes.stories.tsx',
  'states.stories.tsx',
  'layouts.stories.tsx',
  'behaviors.stories.tsx',
]

const isPrimitiveWithRoot = (directory: string, names: readonly string[]) => {
  const parent = basename(dirname(resolve(directory)))
  const folder = basename(directory)
  return parent === 'primitives' && names.includes(`${folder}.stories.tsx`)
}

export function isLegacyFile(
  name: string,
  directory = '',
  names: readonly string[] = [],
) {
  if (
    primitiveGroupFiles.includes(name) &&
    isPrimitiveWithRoot(directory, names)
  )
    return false
  return legacyFiles.includes(name)
}

export async function findLegacyFormat(roots: readonly string[]) {
  const found: DocsViolation[] = []
  const pending = roots.filter((root) => existsSync(root))
  const seen = new Set<string>()
  while (pending.length) {
    const directory = pending.pop() as string
    let real: string
    try {
      real = realpathSync(directory)
    } catch {
      continue
    }
    if (seen.has(real)) continue
    seen.add(real)
    const entries = await readdir(directory, { withFileTypes: true })
    const names = entries.map((entry) => entry.name)
    for (const entry of entries) {
      const path = join(directory, entry.name)
      if (isDirectoryEntry(entry, path)) pending.push(path)
      if (entry.isFile() && isLegacyFile(entry.name, directory, names))
        found.push({
          file: directory,
          line: 0,
          rule: 'legacy-format',
          message: `${entry.name} belongs to the retired multi-page format; document the component in one <component>.stories.tsx`,
        })
    }
  }
  return found
}

const isPascalCase = (name: string) => /^[A-Z][A-Za-z0-9]*$/.test(name)

const hasJsDoc = (node: ts.Node) =>
  ((node as { jsDoc?: ts.JSDoc[] }).jsDoc ?? []).some((doc) =>
    typeof doc.comment === 'string'
      ? doc.comment.trim() !== ''
      : !!doc.comment?.length,
  )

const isExported = (node: ts.Node) =>
  ts.canHaveModifiers(node) &&
  !!ts
    .getModifiers(node)
    ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)

export function findInSource(file: string, source: string) {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const found: DocsViolation[] = []
  const report = (node: ts.Node, message: string, name: string) =>
    found.push({
      file,
      line:
        sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
          .line + 1,
      rule: 'jsdoc',
      message: `${name}: ${message}`,
    })

  const declarations = new Map<
    string,
    ts.InterfaceDeclaration | ts.TypeAliasDeclaration
  >()
  for (const statement of sourceFile.statements)
    if (
      (ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement)) &&
      isExported(statement)
    )
      declarations.set(statement.name.text, statement)

  const checkMembers = (
    members: ts.NodeArray<ts.TypeElement>,
    owner: string,
  ) => {
    for (const member of members) {
      if (!ts.isPropertySignature(member) && !ts.isMethodSignature(member))
        continue
      if (hasJsDoc(member)) continue
      const name = member.name.getText(sourceFile)
      report(member, `prop "${name}" has no JSDoc`, owner)
    }
  }

  const visited = new Set<string>()
  const checkType = (type: ts.TypeNode, owner: string) => {
    if (ts.isParenthesizedTypeNode(type)) return checkType(type.type, owner)
    if (ts.isTypeLiteralNode(type)) return checkMembers(type.members, owner)
    if (ts.isIntersectionTypeNode(type)) {
      for (const part of type.types) checkType(part, owner)
      return
    }
    if (ts.isTypeReferenceNode(type)) {
      for (const argument of type.typeArguments ?? [])
        checkType(argument, owner)
      if (!ts.isIdentifier(type.typeName)) return
      const declaration = declarations.get(type.typeName.text)
      if (!declaration || visited.has(declaration.name.text)) return
      visited.add(declaration.name.text)
      if (ts.isInterfaceDeclaration(declaration)) {
        checkMembers(declaration.members, owner)
        for (const heritage of declaration.heritageClauses ?? [])
          for (const parent of heritage.types) {
            if (!ts.isIdentifier(parent.expression)) continue
            const local = declarations.get(parent.expression.text)
            if (
              local &&
              ts.isInterfaceDeclaration(local) &&
              !visited.has(local.name.text)
            ) {
              visited.add(local.name.text)
              checkMembers(local.members, owner)
            }
          }
      } else checkType(declaration.type, owner)
    }
  }

  const checkComponent = (
    name: string,
    docNode: ts.Node,
    fn: ts.FunctionLikeDeclaration,
  ) => {
    if (!hasJsDoc(docNode)) report(docNode, 'component has no JSDoc', name)
    const parameter = fn.parameters[0]
    if (!parameter?.type) return
    visited.clear()
    checkType(parameter.type, name)
  }

  for (const statement of sourceFile.statements) {
    if (!isExported(statement)) continue
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name &&
      isPascalCase(statement.name.text)
    )
      checkComponent(statement.name.text, statement, statement)
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations) {
        const initializer = declaration.initializer
        if (
          ts.isIdentifier(declaration.name) &&
          isPascalCase(declaration.name.text) &&
          initializer &&
          (ts.isArrowFunction(initializer) ||
            ts.isFunctionExpression(initializer))
        )
          checkComponent(declaration.name.text, statement, initializer)
      }
  }
  return found
}

export function withoutExceptions(
  found: readonly DocsViolation[],
  exceptions: readonly DocsException[],
) {
  return found.filter(
    ({ file, rule, message }) =>
      !exceptions.some(
        (exception) =>
          resolve(exception.file) === resolve(file) &&
          exception.rule === rule &&
          (!exception.name || message.startsWith(`${exception.name}:`)),
      ),
  )
}

export async function manifestComponentFiles(
  manifest: { items: Record<string, { paths?: string[] }> },
  directory: string,
) {
  const paths = Object.entries(manifest.items).flatMap(
    ([name, item]) => item.paths ?? [`${name}.tsx`],
  )
  return paths
    .filter((path) => path.endsWith('.tsx'))
    .map((path) => join(directory, path))
    .filter((path) => existsSync(path))
    .sort()
}

export async function findMissingJsDoc(files: readonly string[]) {
  const found = await Promise.all(
    files.map(async (file) => findInSource(file, await readFile(file, 'utf8'))),
  )
  return found.flat()
}

/** Members of every exported `*Props` interface or type literal of a block file. */
export function findPropsWithoutJsDoc(file: string, source: string) {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const found: DocsViolation[] = []
  const check = (members: ts.NodeArray<ts.TypeElement>, owner: string) => {
    for (const member of members) {
      if (!ts.isPropertySignature(member) && !ts.isMethodSignature(member))
        continue
      if (hasJsDoc(member)) continue
      found.push({
        file,
        line:
          sourceFile.getLineAndCharacterOfPosition(member.getStart(sourceFile))
            .line + 1,
        rule: 'jsdoc',
        message: `${owner}: prop "${member.name.getText(sourceFile)}" has no JSDoc`,
      })
    }
  }
  for (const statement of sourceFile.statements) {
    if (!isExported(statement)) continue
    if (
      ts.isInterfaceDeclaration(statement) &&
      statement.name.text.endsWith('Props')
    )
      check(statement.members, statement.name.text)
    if (
      ts.isTypeAliasDeclaration(statement) &&
      statement.name.text.endsWith('Props') &&
      ts.isTypeLiteralNode(statement.type)
    )
      check(statement.type.members, statement.name.text)
  }
  return found
}

async function blockSourceFiles(
  directory: string,
  seen = new Set<string>(),
): Promise<string[]> {
  if (!existsSync(directory)) return []
  let real: string
  try {
    real = realpathSync(directory)
  } catch {
    return []
  }
  if (seen.has(real)) return []
  seen.add(real)
  const files: string[] = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (isDirectoryEntry(entry, path))
      files.push(...(await blockSourceFiles(path, seen)))
    else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name))
      files.push(path)
  }
  return files
}

export async function findBlockJsDoc() {
  const found: DocsViolation[] = []
  for (const file of await blockSourceFiles(blocksDirectory)) {
    const source = await readFile(file, 'utf8')
    if (file.endsWith('.tsx')) found.push(...findInSource(file, source))
    found.push(...findPropsWithoutJsDoc(file, source))
  }
  return found
}

if (import.meta.main) {
  const exceptions = JSON.parse(
    await readFile(exceptionsPath, 'utf8'),
  ) as DocsException[]
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  const sources = await manifestComponentFiles(manifest, componentsDirectory)
  const only = process.argv.slice(2).filter((arg) => !arg.startsWith('-'))
  const found = withoutExceptions(
    [
      ...(await findLegacyFormat(formatRoots)),
      ...(await findMissingJsDoc(sources)),
      ...(await findBlockJsDoc()),
    ],
    exceptions,
  ).filter(
    ({ file }) =>
      !only.length || only.some((prefix) => file.startsWith(prefix)),
  )
  for (const { file, line, message } of found)
    console.error(`${file}${line ? `:${line}` : ''} ${message}`)
  if (found.length) {
    console.error(`\n${found.length} docs violation(s)`)
    process.exit(1)
  }
  console.log('docs: ok')
}
