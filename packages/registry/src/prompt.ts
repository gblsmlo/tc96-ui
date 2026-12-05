import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readAliases, readInstallConfig } from './config'
import {
  defaultConfig,
  type InstallConfig,
  type PromptProp,
  type PromptSource,
  rewriteRepoImports,
  rewriteRepoSpecifier,
} from './manifest'

export const assemblyRules = [
  'Controlled: data comes through props; no fetch, filter, sort or persistence.',
  'No CSS, tokens or theme; layout classes only, merged with cn.',
  'Status, priority and property icons, tones and labels from @tc96/ui/lib/vocabulary.',
  'Dates through @tc96/ui/helpers/date; never Intl.DateTimeFormat.',
  'Imports go down: blocks -> patterns -> ui -> utils.',
]

export const assemblyAcceptance = [
  "Your typecheck of the package that received the files and of the app that mounts them (for example `bun run --filter '<app>' typecheck`).",
  'Your formatter on the pages you touched, and on the installed folder unless your formatter ignores it on purpose: the files arrive in the registry style (Biome, width 80, no semicolons).',
  'Your tests of the pages that mount the item; a test changes only when a label or the structure it reads changed.',
  'Your architecture or boundary checks, when the consumer has them.',
  'No reference fixture left in your code: grep the pages for the names the Reference defines and for empty handlers (`() => undefined`, `() => {}`).',
]

/** The install config a prompt is written for, and where it was read from. */
export async function promptConfig(
  consumer: string | undefined,
  blocks: boolean,
): Promise<{ config: InstallConfig; source: string }> {
  if (!consumer) return { config: defaultConfig, source: 'tc96-mono defaults' }
  const components = join(consumer, 'components.json')
  try {
    const { warnings, ...config } = await readInstallConfig(consumer, {
      blocks,
    })
    return {
      config: config as InstallConfig,
      source: `${components}${warnings.length ? ` (${warnings.join(' ')})` : ''}`,
    }
  } catch (error) {
    if (!existsSync(components)) throw error
    return {
      config: {
        aliases: readAliases(JSON.parse(readFileSync(components, 'utf8'))),
        paths: defaultConfig.paths,
      },
      source: `${components} (the ui package does not export every alias yet; Install step 1 fixes it)`,
    }
  }
}

export function escapeCell(text: string) {
  return text.replace(/\|/g, '\\|')
}

function propRole(row: PromptProp) {
  if (/^on[A-Z]/.test(row.name)) return 'handler'
  if (/Href$/.test(row.name) || row.name === 'renderLink') return 'route'
  if (row.name === 'labels') return 'labels'
  if (/ReactNode/.test(row.type)) return 'slot'
  if (
    /^(pending|error|fieldErrors|sent|destination|resendIn|values|value|disabled|loading)$/.test(
      row.name,
    )
  )
    return 'state'
  return 'option'
}

const roleOrder = ['handler', 'state', 'route', 'slot', 'labels', 'option']

function mountTable(rows: PromptProp[]) {
  const sorted = [...rows].sort(
    (a, b) =>
      Number(b.required) - Number(a.required) ||
      roleOrder.indexOf(propRole(a)) - roleOrder.indexOf(propRole(b)) ||
      a.name.localeCompare(b.name),
  )
  return [
    '| Prop | Role | Type | Required | Description |',
    '| --- | --- | --- | --- | --- |',
    ...sorted.map(
      (row) =>
        `| \`${row.name}\` | ${propRole(row)} | \`${escapeCell(row.type)}\` | ${row.required ? 'yes' : 'no'} | ${escapeCell(row.description)} |`,
    ),
  ]
}

function wiring(rows: PromptProp[]) {
  const named = (role: string) =>
    rows
      .filter((row) => propRole(row) === role)
      .map((row) => `\`${row.name}\``)
      .join(', ')
  const line = (role: string, text: string) =>
    named(role) ? [`- ${named(role)}: ${text}`] : []
  return [
    ...line(
      'handler',
      "call the consumer's own action or hook; validation, messages and redirects stay in the consumer.",
    ),
    ...line(
      'state',
      "the consumer's own state: set `pending` around the call, `error` from its own messages, `fieldErrors` from its own validation.",
    ),
    ...line(
      'route',
      "the consumer's real routes; pass `renderLink` when the app has a client router.",
    ),
    ...line(
      'slot',
      "the consumer's own content (its image, its logo), or leave it out.",
    ),
    ...line(
      'labels',
      'only the keys whose text differs from the defaults (Portuguese); the keys and defaults are in `labels.ts` of the installed folder, and a key left out keeps its default.',
    ),
    '- Leave out every prop whose feature the consumer lacks (social providers, terms page, resend) and say so in the report; never fake it.',
    '- A page that already mounts an older copy of the block keeps its props: check each one against the table above.',
  ]
}

/** The assembly prompt of one item, written with the consumer's aliases and paths. */
export function renderPrompt(
  source: PromptSource,
  config: InstallConfig,
  aliasSource: string,
): string {
  const template = source.kind === 'template'
  const block = source.kind === 'block'
  const { item, folder, root, rows, edges } = source
  const consumerImport = (specifier: string) =>
    template ? specifier : rewriteRepoSpecifier(specifier, config)
  const code = template
    ? source.code
    : rewriteRepoImports('reference.tsx', source.code, config)
  const category = block ? (folder.split('/')[0] ?? '') : ''
  const blocksPath = config.paths.blocks ?? defaultConfig.paths.blocks

  const targetLines = template
    ? [
        'Layout tc96-mono. Imports: @tc96/ui/<component>, @tc96/ui/patterns, @tc96/utils (cn).',
      ]
    : [
        `Aliases from ${aliasSource}: ui \`${config.aliases.ui}\`, blocks \`${config.aliases.blocks}\`, patterns \`${config.aliases.patterns}\`, helpers \`${config.aliases.helpers}\`, utils \`${config.aliases.utils}\` (cn).`,
        'Every import below is already written with these aliases, as `tc96 add` rewrites the installed files.',
      ]

  const landing = block
    ? `\`${blocksPath}/${folder.split('/').slice(1).join('/')}/\`${source.hasShared ? ` and its group's \`shared/\` beside it` : ''}`
    : `\`${config.paths.patterns}/${folder}/\``
  const { installed, siblings, frame } = source
  const installLines = template
    ? []
    : [
        '## Install',
        '1. Once per consumer, when `tc96 add --dry-run` stops with `Cannot find where ... points`: `tc96 init`. It keeps an existing components.json and adds to the ui package `exports` every tc96 entry that is missing (`helpers`, `patterns` and their subpaths), also those this item does not import. If the dry run already runs, skip init; if init refuses a layout it does not know, add the missing `exports` by hand.',
        `2. \`tc96 add ${item} --dry-run\` lists every file it would write; \`--diff\` prints the ones that differ from yours.`,
        `3. \`tc96 add ${item}\`. On a file that differs, \`--overwrite\` takes the registry's and \`--yes\` keeps yours.`,
        `4. The files land in ${landing}.${block ? ` The category folder \`${category}/\` of the tc96-ui source is dropped.` : ''}`,
        ...(block
          ? [
              `5. An older copy at another path (for example \`${blocksPath}/${folder}/\`) is not detected and stays where it is: diff the old and the new \`shared/\` (a local block may rely on its API), point every importer at \`${consumerImport(root.from)}\`, move any local block that imports the old \`shared/\` next to the new one, grep code and docs for the old path, then delete the old folder.`,
            ]
          : []),
        ...(installed
          ? [
              `${block ? 6 : 5}. Also installed when missing: ui ${installed.registryDependencies.map((name) => `\`${name.replace(/^@ui\//, '')}\``).join(', ') || 'none'}; npm ${installed.dependencies.map((name) => `\`${name}\``).join(', ') || 'none'}. These are this item's own; a sibling may add others. A ui component or npm package you already have is kept, with your version, and a package your workspace takes from a catalog is written as \`catalog:\`.`,
              ...(siblings.length > 1
                ? [
                    `${block ? 7 : 6}. ${siblings.map((name) => `\`${name}\``).join(', ')} mount the same \`${frame}\` from the group's \`shared/\`: one family, installed in one \`tc96 add\` call or in any order.`,
                  ]
                : []),
            ]
          : []),
        '',
      ]

  const partsLines = block
    ? [
        '## Mount',
        `\`import { ${root.id} } from '${consumerImport(root.from)}'\` is the only part a page mounts.`,
        '',
        ...mountTable(rows),
        '',
        '## Wiring',
        ...(source.rendersPage
          ? [
              `- ${root.id} renders the whole page with its own \`main\`: mount it with no page frame around it (a layout that draws its own frame is made bare for that route).`,
            ]
          : []),
        ...wiring(rows),
        '',
        '## Inside the block',
        ...(source.sharedParts.length
          ? [
              `In the group's \`shared/\`, installed with ${root.id}; a page never imports them and the blocks alias does not reach them: ${source.sharedParts.join(', ')}.`,
            ]
          : []),
        ...(source.uiParts.length
          ? [
              `Your own ui components it composes, installed only when missing: ${source.uiParts.join(', ')}.`,
            ]
          : []),
        ...edges,
        '',
      ]
    : [
        '## Parts',
        '| Part | Import | Required props |',
        '| --- | --- | --- |',
        ...source.parts.map(
          (part) =>
            `| \`${part.id}\` | \`import { ${part.id} } from '${consumerImport(part.from)}'\` | ${part.props} |`,
        ),
        '',
        '## Composition',
        ...edges,
        '',
        ...(template ? ['## Decomposition', ...source.decomposition, ''] : []),
      ]

  const referenceLines = template
    ? []
    : [
        `Shape only: every value below is a fixture. Replace every handler, route, slot and list with the consumer's own, or leave the prop out.${source.fixtures.length ? ` Fixtures defined here: ${source.fixtures.map((name) => `\`${name}\``).join(', ')}.` : ''}${source.fixturePackages.length ? ` Packages only the fixtures import, not installed by \`tc96 add\`: ${source.fixturePackages.map((name) => `\`${name}\``).join(', ')}.` : ''}`,
        '',
      ]

  const acceptance = template
    ? [
        'bun run typecheck',
        'bun run ui-registry:check && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check',
      ]
    : assemblyAcceptance.map((line) => `- ${line}`)

  return [
    `# ${template ? 'Assemble' : 'Install and assemble'} ${source.name}`,
    '',
    '## Goal',
    source.goal,
    '',
    '## Target',
    ...targetLines,
    '',
    ...installLines,
    ...partsLines,
    '## Rules',
    ...assemblyRules.map((rule) => `- ${rule}`),
    '',
    '## Reference',
    ...referenceLines,
    '```tsx',
    code.trimEnd(),
    '```',
    '',
    '## Acceptance',
    ...acceptance,
  ].join('\n')
}
