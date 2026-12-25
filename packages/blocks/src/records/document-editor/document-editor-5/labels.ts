import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { DocumentEditor5Labels } from './types'

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

export const defaultDocumentEditor5Labels: DocumentEditor5Labels = {
  acceptAll: 'Accept all',
  assistant: 'Assistant',
  bubble: 'Actions for the selected passage',
  bubbleAsk: 'Ask the assistant',
  bubbleSpelling: 'Fix spelling',
  bubbleSummary: 'Summarize',
  clearPassage: 'Remove selected passage',
  collapse: 'Collapse assistant',
  conversation: 'Conversation with the assistant',
  dock: 'Writing assistant',
  document: 'Launch plan',
  done: (edits, findings) =>
    findings > 0
      ? `Done: ${plural(findings, 'finding', 'findings')}, no changes to the text.`
      : edits > 0
        ? `Done: ${plural(edits, 'suggestion written', 'suggestions written')} in the text.`
        : 'Done: there was nothing to suggest.',
  emptyDescription:
    'Pick a task or type / in the field below. The changes enter the text as suggestions for you to accept or reject.',
  emptyTitle: 'How can I help with the plan?',
  failed:
    'The task failed. Nothing changed beyond the suggestions already written.',
  fallback: (request) =>
    `I did not understand “${request}”. Try one of these tasks:`,
  findingKinds: {
    owner: propertyLabels.owner,
    question: 'Question',
    tbd: 'To be defined',
  },
  findings: 'Findings',
  findingsEmpty: 'Nothing found in the text.',
  goTo: 'Go to the passage',
  goToFinding: (finding) => `Go to the passage: ${finding.text}`,
  jump: 'Go to the latest',
  next: 'Next suggestion',
  passage: (text) => `Passage: ${text}`,
  pending: (count) =>
    plural(count, 'suggestion to review', 'suggestions to review'),
  position: (current, total) => `${current} of ${total}`,
  previous: 'Previous suggestion',
  rejectAll: 'Reject all',
  request: 'Ask the assistant for something',
  requestPlaceholder: 'Ask for something, for example “tighten the text”',
  review: {
    accept: 'Accept',
    acceptChange: (change) =>
      `Accept suggestion from ${change.author.name}: ${change.after || change.before}`,
    empty: 'No suggestions to review.',
    kind: { delete: 'Deletion', insert: 'Insertion', replace: 'Replacement' },
    list: 'Assistant suggestions',
    now: 'After',
    reject: 'Reject',
    rejectChange: (change) =>
      `Reject suggestion from ${change.author.name}: ${change.after || change.before}`,
    was: 'Before',
  },
  reviewTitle: 'Suggestion review',
  running: (task) => `Working: ${task}`,
  send: 'Send request',
  steps: 'Task steps',
  stop: 'Stop',
  stopped: (edits) =>
    `Stopped: ${plural(edits, 'suggestion kept', 'suggestions kept')} in the text.`,
  tasks: {
    checklist: 'Add checklist',
    owners: 'List owners',
    questions: 'List open questions',
    spelling: 'Fix spelling',
    summary: 'Write summary',
    tighten: 'Tighten the text',
  },
  taskMenu: 'Choose a task',
  tasksGroup: 'Assistant tasks',
  typing: 'The assistant is working',
  undo: 'Undo last decision',
}
