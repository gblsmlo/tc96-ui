import { spawnSync } from 'node:child_process'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import Anthropic from '@anthropic-ai/sdk'
import { readAliases } from '../../packages/registry/src/config'
import { buildPrompt } from '../assembly-prompt'
import { createConsumer, installPatterns } from '../consumer'
import { cases, type EvalCase } from './cases'

const outputDirectory = join(process.env.TMPDIR ?? tmpdir(), 'evals')

const SYSTEM_PROMPT = `You assemble UI for a tc96-mono consumer from the documentation in the user message only.

Role:
- The user asks for a screen, section or component. The documentation lists the parts to use, their imports, how they nest and a reference implementation.
- Use only the parts and imports the documentation shows. Do not invent exports.

Aliases:
- The documentation writes imports with @tc96/ui/..., @tc96/utils and @tc96/ui/blocks/....
- The consumer's own aliases are listed under "Consumer aliases" in the user message. When they differ from @tc96/*, every import must use the consumer's alias in place of the @tc96/* prefix.

Hard rules:
- Data comes through props or local constants; the component never fetches (no fetch, no data libraries).
- No CSS, no tokens, no theme; layout classes only, merged with cn.
- Status, priority and property icons, tones and labels come from the vocabulary module, as the documentation's Rules say.
- Dates and times come from the date helpers, as the documentation's Rules say; never Intl.DateTimeFormat, toLocaleDateString or toLocaleTimeString.
- Never import a relative path that points at a Storybook file; inline the data you need in the module.
- User-facing text is in Brazilian Portuguese.

Output contract:
- Answer with exactly one \`\`\`tsx fenced block holding one module that default-exports the page or section component.
- Nothing else: no text before or after the block, no second block.`

interface Usage {
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
}
interface Result {
  id: string
  pass: boolean
  reason: string
  usage?: Usage
}

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const caseIndex = args.indexOf('--case')
const only = caseIndex >= 0 ? args[caseIndex + 1] : undefined
const selected = cases.filter((item) => !only || item.id === only)
if (selected.length === 0) throw new Error(`Unknown case: ${only}`)

async function userText(item: EvalCase, aliasText: string) {
  const sections = [`${item.request}`, '', '## Consumer aliases', aliasText]
  for (const doc of item.docs) {
    const { prompt } = await buildPrompt(doc)
    sections.push('', `## Documentation: ${doc}`, '', prompt)
  }
  return sections.join('\n')
}

function extractCode(message: Anthropic.Beta.BetaMessage) {
  const text = message.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('')
  const fences = [...text.matchAll(/```tsx\n([\s\S]*?)```/g)]
  if (fences.length !== 1)
    throw new Error(`expected one tsx fence, found ${fences.length}`)
  return fences[0]?.[1] ?? ''
}

async function generate(system: string, user: string) {
  const client = new Anthropic()
  const stream = client.beta.messages.stream({
    model: process.env.EVAL_MODEL ?? 'claude-opus-5-5',
    max_tokens: 64000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'high' },
    system: [
      { type: 'text', text: system, cache_control: { type: 'ephemeral' } },
    ],
    messages: [{ role: 'user', content: user }],
  })
  return stream.finalMessage()
}

function staticChecks(code: string, aliasesDiffer: boolean) {
  const problems: string[] = []
  if (
    /Intl\.(DateTimeFormat|RelativeTimeFormat)|toLocale(Date|Time)String/.test(
      code,
    )
  )
    problems.push('uses a date API outside the date helpers')
  if (/\bfetch\(/.test(code)) problems.push('calls fetch(')
  for (const match of code.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    const specifier = match[1] ?? ''
    if (specifier.startsWith('..'))
      problems.push(`relative import ${specifier}`)
    if (aliasesDiffer && specifier.startsWith('@tc96/'))
      problems.push(`import ${specifier} not rewritten to the consumer alias`)
  }
  return problems
}

function typeErrors(root: string, file: string) {
  const result = spawnSync(
    join(root, 'node_modules/.bin/tsc'),
    ['--noEmit', '--pretty', 'false'],
    { cwd: root, encoding: 'utf8' },
  )
  return `${result.stdout}${result.stderr}`
    .split('\n')
    .filter((line) => line.startsWith(`${file}(`))
}

async function judge(
  item: EvalCase,
  code: string,
  root: string,
  aliasesDiffer: boolean,
) {
  const path = join(root, item.file)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, code)
  try {
    const problems = [
      ...staticChecks(code, aliasesDiffer),
      ...typeErrors(root, item.file),
    ]
    return problems
  } finally {
    await rm(path, { force: true })
  }
}

async function runCase(
  item: EvalCase,
  user: string,
  root: string,
  aliasesDiffer: boolean,
): Promise<Result> {
  let message: Anthropic.Beta.BetaMessage
  try {
    message = await generate(SYSTEM_PROMPT, user)
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError)
      return { id: item.id, pass: false, reason: 'rate limited (429)' }
    if (error instanceof Anthropic.APIError)
      return {
        id: item.id,
        pass: false,
        reason: `API error ${error.status}: ${error.message}`,
      }
    throw error
  }
  const usage: Usage = {
    input: message.usage.input_tokens,
    output: message.usage.output_tokens,
    cacheRead: message.usage.cache_read_input_tokens ?? 0,
    cacheWrite: message.usage.cache_creation_input_tokens ?? 0,
  }
  if (message.stop_reason === 'refusal' || message.stop_reason === 'max_tokens')
    return { id: item.id, pass: false, reason: message.stop_reason, usage }
  let code: string
  try {
    code = extractCode(message)
  } catch (error) {
    return {
      id: item.id,
      pass: false,
      reason: error instanceof Error ? error.message : String(error),
      usage,
    }
  }
  const problems = await judge(item, code, root, aliasesDiffer)
  return {
    id: item.id,
    pass: problems.length === 0,
    reason: problems.length === 0 ? 'ok' : problems.slice(0, 5).join(' | '),
    usage,
  }
}

await mkdir(outputDirectory, { recursive: true })
const consumer = await createConsumer('consumer-evals')
// The example's src/ssr.tsx imports TextProperty, so the clean consumer needs
// the properties pattern before tsc can pass.
const baselineInstall = ['properties']
await installPatterns(consumer, [
  ...new Set([...baselineInstall, ...cases.flatMap((item) => item.install)]),
])
const aliases = readAliases(
  JSON.parse(await readFile(join(consumer.root, 'components.json'), 'utf8')),
)
const aliasText = Object.entries(aliases)
  .map(([name, value]) => `- ${name}: ${value}`)
  .join('\n')
const aliasesDiffer = aliases.ui !== '@tc96/ui'

if (dryRun) {
  for (const item of selected) {
    const text = `# System\n\n${SYSTEM_PROMPT}\n\n# User\n\n${await userText(item, aliasText)}\n`
    await writeFile(join(outputDirectory, `${item.id}.prompt.md`), text)
    console.log(`${item.id}: ${text.length} characters`)
  }
  process.exit(0)
}

const results: Result[] = []
for (const item of selected) {
  const result = await runCase(
    item,
    await userText(item, aliasText),
    consumer.root,
    aliasesDiffer,
  )
  results.push(result)
  console.log(
    `${result.pass ? 'PASS' : 'FAIL'} ${result.id} — ${result.reason}`,
  )
}
const passed = results.filter((result) => result.pass).length
const total = results.reduce(
  (sum, { usage }) => ({
    input: sum.input + (usage?.input ?? 0),
    output: sum.output + (usage?.output ?? 0),
    cacheRead: sum.cacheRead + (usage?.cacheRead ?? 0),
    cacheWrite: sum.cacheWrite + (usage?.cacheWrite ?? 0),
  }),
  { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
)
const objective = passed >= 8 ? 'pass' : 'fail'
await writeFile(
  join(outputDirectory, 'report.json'),
  `${JSON.stringify({ passed, of: results.length, objective, usage: total, results }, null, 2)}\n`,
)
console.log(`${passed}/${results.length}`)
console.log(`OBJ-1: ${objective}`)
console.log(`usage: ${JSON.stringify(total)}`)
