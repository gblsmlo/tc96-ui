import type { Assembly, InstallConfig, RegistryFile } from './manifest'

export const assemblyFileName = 'ASSEMBLY.md'

const edgeLine = ({
  parent,
  child,
  slot,
  cardinality,
  provider,
}: Assembly['graphs'][number]['edges'][number]) =>
  `- \`${parent}\` > \`${child}\` (${slot}, ${cardinality})${provider ? ', requires the parent above it' : ''}`

/** The ASSEMBLY.md a consumer receives next to an installed pattern. */
export function assemblyMarkdown(assembly: Assembly): string {
  const [own] = assembly.graphs
  const nodes = new Map(
    assembly.graphs.flatMap((graph) =>
      graph.nodes.map((node) => [node.id, node.from] as const),
    ),
  )
  return [
    `# Assemble ${own?.pattern ?? assembly.item}`,
    '',
    `Written by \`tc96 add ${assembly.item}\`. It says which part goes inside which, and shows one complete assembly taken from the tc96-ui story \`${assembly.reference.story}\`. A later install keeps your edits to this file unless you approve the overwrite.`,
    '',
    '## Parts',
    '',
    '| Part | Import |',
    '| --- | --- |',
    ...[...nodes].map(
      ([id, from]) => `| \`${id}\` | \`import { ${id} } from '${from}'\` |`,
    ),
    '',
    '## Composition',
    ...assembly.graphs.flatMap((graph) => [
      '',
      `### ${graph.pattern}`,
      '',
      ...(graph.edges.length
        ? graph.edges.map(edgeLine)
        : ['- Mounted alone: its parts render inside it.']),
    ]),
    '',
    '## Reference',
    '',
    '```tsx',
    assembly.reference.code.trimEnd(),
    '```',
    '',
  ].join('\n')
}

/** One ASSEMBLY.md per assembly, placed in the pattern's folder under the patterns path. */
export function assemblyFiles(
  assemblies: readonly Assembly[],
  config: InstallConfig,
): RegistryFile[] {
  return assemblies.flatMap((assembly) => {
    const folder = assembly.graphs[0]?.pattern
    if (!folder) return []
    return [
      {
        path: `patterns/${folder}/${assemblyFileName}`,
        type: 'registry:file',
        content: assemblyMarkdown(assembly),
        target: `~/${config.paths.patterns}/${folder}/${assemblyFileName}`,
      },
    ]
  })
}

/** The reference code inside an ASSEMBLY.md, or undefined when it has none. */
export function assemblyReference(markdown: string): string | undefined {
  return markdown.match(/## Reference\n\n```tsx\n([\s\S]*?)\n```/)?.[1]
}
