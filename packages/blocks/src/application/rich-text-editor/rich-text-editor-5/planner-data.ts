import type { RichTextEditor5Task } from './types'

export interface RichTextEditor5PlannerData {
  /** Items the checklist task adds to the document. */
  checklist: readonly string[]
  /** Unaccented, lowercase words that name each task in a typed request. */
  keywords: Record<RichTextEditor5Task, readonly string[]>
  /** Verbs that, after a teammate name, mark who does the task. */
  ownerVerbs: readonly string[]
  /** Words that, before a teammate name, mark who owns the task. */
  ownerWords: readonly string[]
  /** Long passages and the shorter text that replaces each one. */
  rewrites: readonly { from: string; to: string }[]
  /** Texts of the steps shown while the task runs. */
  steps: {
    editing: (count: number) => string
    planning: (task: string) => string
    readingDocument: (lines: number) => string
    readingPassage: string
    reviewing: Record<RichTextEditor5Task, string>
  }
  /** Summary added below the first line of the document. */
  summary: string
  /** Summary added after a selected passage; receives its first sentence. */
  summaryOf: (sentence: string) => string
  /** Name of each task inside the planning step. */
  taskNames: Record<RichTextEditor5Task, string>
  /** People the owners task looks for. */
  teammates: readonly string[]
  /** Misspelled words and their correction. */
  typos: Readonly<Record<string, string>>
  /** Phrases that mark a point still open in the document. */
  undefinedWords: readonly string[]
}

export const defaultPlannerData: RichTextEditor5PlannerData = {
  checklist: [
    'Migrate the articles from the old help center',
    'Validate the search flows with support',
    'Review the legal texts',
    'Announce the pilot to customers',
  ],
  keywords: {
    checklist: ['checklist', 'to-do', 'steps', 'tasks'],
    owners: ['owner', 'responsible', 'who does', 'assignee'],
    questions: ['question', 'doubt', 'pending', 'open point'],
    spelling: ['spelling', 'typo', 'fix', 'grammar', 'correct'],
    summary: ['summar', 'synthesis', 'tldr', 'recap'],
    tighten: ['tighten', 'concise', 'shorten', 'rewrite', 'direct'],
  },
  ownerVerbs: [
    'owns',
    'takes',
    'validates',
    'reviews',
    'delivers',
    'prepares',
    'approves',
    'publishes',
    'leads',
    'answers',
  ],
  ownerWords: ['owner', 'responsible'],
  rewrites: [
    { from: 'due to the fact that', to: 'because' },
    { from: 'for the purpose of carrying out the migration', to: 'to migrate' },
  ],
  steps: {
    editing: (count) =>
      `Writing ${count === 1 ? '1 suggestion' : `${count} suggestions`} in the text`,
    planning: (task) => `Understanding the request: ${task}`,
    readingDocument: (lines) =>
      `Reading the document (${lines === 1 ? '1 passage' : `${lines} passages`})`,
    readingPassage: 'Reading the selected passage',
    reviewing: {
      checklist: 'Building the launch task list',
      owners: 'Looking for tasks with an owner',
      questions: 'Looking for questions and open points',
      spelling: 'Checking each word against the known errors',
      summary: 'Condensing the main ideas',
      tighten: 'Looking for passages that can be shorter',
    },
  },
  summary:
    'Summary: the new help center goes live in three waves, starts with a pilot with selected customers and depends on the migration of the articles and the validation by support.',
  summaryOf: (sentence) => `In short: ${sentence}`,
  taskNames: {
    checklist: 'add a checklist',
    owners: 'list owners',
    questions: 'list open questions',
    spelling: 'fix the spelling',
    summary: 'write a summary',
    tighten: 'tighten the text',
  },
  teammates: ['Marina', 'Rafael', 'Camila', 'Diego'],
  typos: {
    acheive: 'achieve',
    enviroment: 'environment',
    priorirty: 'priority',
    recieve: 'receive',
    validaton: 'validation',
  },
  undefinedWords: ['TBD', 'to be defined', 'to be confirmed'],
}
