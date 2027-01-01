import { defaultPlannerData, type Editor5PlannerData } from './planner-data'
import type {
  Editor5Edit,
  Editor5Finding,
  Editor5Plan,
  Editor5Planner,
  Editor5Step,
  Editor5StepKind,
  Editor5Task,
} from './types'

export const matchOrder: readonly Editor5Task[] = [
  'spelling',
  'tighten',
  'summary',
  'checklist',
  'questions',
  'owners',
]

export const selectionTasks: readonly Editor5Task[] = [
  'spelling',
  'tighten',
  'summary',
]

export const fallbackTasks: readonly Editor5Task[] = [
  'spelling',
  'tighten',
  'summary',
]

const normalize = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function matchTask(
  request: string,
  data: Editor5PlannerData = defaultPlannerData,
): Editor5Task | null {
  const text = normalize(request)
  let best: Editor5Task | null = null
  let bestHits = 0
  for (const task of matchOrder) {
    const hits = data.keywords[task].filter((word) =>
      text.includes(word),
    ).length
    if (hits > bestHits) {
      best = task
      bestHits = hits
    }
  }
  return best
}

const escapePattern = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const wordPattern = (word: string, flags = 'gu') =>
  new RegExp(`(?<![\\p{L}])${escapePattern(word)}(?![\\p{L}])`, flags)

const step = (
  task: Editor5Task,
  index: number,
  kind: Editor5StepKind,
  text: string,
): Editor5Step => ({ id: `${task}-${index}`, kind, text })

const sentencesOf = (line: string) =>
  (line.match(/[^.!?]+[.!?]?/g) ?? [])
    .map((part) => part.trim())
    .filter(Boolean)

function spellingEdits(
  lines: readonly string[],
  data: Editor5PlannerData,
): Editor5Edit[] {
  const edits: Editor5Edit[] = []
  for (const [typo, fix] of Object.entries(data.typos)) {
    const hits = lines.join('\n').match(wordPattern(typo)) ?? []
    for (let index = 0; index < hits.length; index += 1)
      edits.push({ find: typo, text: fix, type: 'replace' })
  }
  return edits
}

function tightenEdits(
  lines: readonly string[],
  data: Editor5PlannerData,
): Editor5Edit[] {
  const edits: Editor5Edit[] = []
  for (const { from, to } of data.rewrites) {
    const hits = lines.join('\n').split(from).length - 1
    for (let index = 0; index < hits; index += 1)
      edits.push({ find: from, text: to, type: 'replace' })
  }
  return edits
}

function summaryEdits(
  lines: readonly string[],
  scoped: boolean,
  data: Editor5PlannerData,
): Editor5Edit[] {
  if (!scoped)
    return [
      {
        after: lines[0] ?? '',
        block: 'p',
        text: data.summary,
        type: 'add-block',
      },
    ]
  const last = [...lines].reverse().find((line) => line.trim().length > 0)
  const first = lines.find((line) => line.trim().length > 0)
  if (!last || !first) return []
  const sentence = sentencesOf(first)[0] ?? first
  const clipped =
    sentence.length > 90 ? `${sentence.slice(0, 87)}...` : sentence
  return [
    {
      after: last.slice(-30),
      text: ` ${data.summaryOf(clipped)}`,
      type: 'insert',
    },
  ]
}

function checklistEdits(
  lines: readonly string[],
  data: Editor5PlannerData,
): Editor5Edit[] {
  const last = lines.at(-1)
  return data.checklist.map((text, index) => {
    const anchor = index === 0 ? last : data.checklist[index - 1]
    return {
      ...(anchor ? { after: anchor } : {}),
      block: 'action_item' as const,
      text,
      type: 'add-block' as const,
    }
  })
}

const anyOf = (words: readonly string[]) => words.map(escapePattern).join('|')

function questionFindings(
  lines: readonly string[],
  data: Editor5PlannerData,
): Editor5Finding[] {
  const found: Editor5Finding[] = []
  const undefinedPattern = new RegExp(
    `(?<!\\p{L})(${anyOf(data.undefinedWords)})(?!\\p{L})`,
    'iu',
  )
  for (const line of lines)
    for (const sentence of sentencesOf(line)) {
      const tbd = undefinedPattern.test(sentence)
      if (!tbd && !sentence.endsWith('?')) continue
      found.push({
        id: `${tbd ? 'tbd' : 'question'}-${found.length + 1}`,
        kind: tbd ? 'tbd' : 'question',
        quote: sentence,
        text: sentence,
      })
    }
  return found
}

function ownerFindings(
  lines: readonly string[],
  data: Editor5PlannerData,
): Editor5Finding[] {
  const found: Editor5Finding[] = []
  for (const line of lines)
    for (const name of data.teammates) {
      const acts = new RegExp(
        `${escapePattern(name)}[^.]*(?<!\\p{L})(${anyOf(data.ownerVerbs)})`,
        'u',
      )
      const owns = new RegExp(
        `(${anyOf(data.ownerWords)})[^.]*${escapePattern(name)}`,
        'iu',
      )
      if (!acts.test(line) && !owns.test(line)) continue
      found.push({
        id: `owner-${found.length + 1}`,
        kind: 'owner',
        quote: line,
        text: `${name}: ${line}`,
      })
      break
    }
  return found
}

export function planAction(
  task: Editor5Task,
  source: string,
  scoped = false,
  data: Editor5PlannerData = defaultPlannerData,
): Editor5Plan {
  const lines = source.split('\n')
  const edits: Editor5Edit[] =
    task === 'spelling'
      ? spellingEdits(lines, data)
      : task === 'tighten'
        ? tightenEdits(lines, data)
        : task === 'summary'
          ? summaryEdits(lines, scoped, data)
          : task === 'checklist'
            ? checklistEdits(lines, data)
            : []
  const findings =
    task === 'questions'
      ? questionFindings(lines, data)
      : task === 'owners'
        ? ownerFindings(lines, data)
        : []
  const steps: Editor5Step[] = [
    step(task, 1, 'planning', data.steps.planning(data.taskNames[task])),
    step(
      task,
      2,
      'reading',
      scoped
        ? data.steps.readingPassage
        : data.steps.readingDocument(lines.filter(Boolean).length),
    ),
    step(task, 3, 'reviewing', data.steps.reviewing[task]),
  ]
  if (edits.length > 0)
    steps.push(step(task, 4, 'editing', data.steps.editing(edits.length)))
  return { edits, findings, steps }
}

export const createPlanner =
  (data: Editor5PlannerData): Editor5Planner =>
  (request) =>
    planAction(
      request.task,
      request.selection ?? request.text,
      request.selection !== null,
      data,
    )
