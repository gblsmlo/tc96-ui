import type { RichTextEditor1Labels } from './types'

export const defaultRichTextEditor1Labels: RichTextEditor1Labels = {
  align: {
    center: 'Align center',
    justify: 'Justify',
    left: 'Align left',
    right: 'Align right',
  },
  blockType: 'Block type',
  blocks: {
    h1: 'Heading 1',
    h2: 'Heading 2',
    h3: 'Heading 3',
    paragraph: 'Text',
  },
  bulletList: 'Bulleted list',
  characters: (count) => `${count} ${count === 1 ? 'character' : 'characters'}`,
  clear: {
    cancel: 'Cancel',
    confirm: 'Clear document',
    description:
      'All the content will be removed. You can restore it right after.',
    done: 'Document cleared',
    restore: 'Restore document',
    title: 'Clear the document?',
  },
  codeBlock: 'Code block',
  copy: {
    html: 'Copy as HTML',
    htmlDone: 'Document copied as HTML',
    text: 'Copy as text',
    textDone: 'Document copied as text',
  },
  divider: 'Divider',
  document: 'Document content',
  editMode: 'Edit',
  emptyTitle: 'Untitled document',
  history: { redo: 'Redo', undo: 'Undo' },
  link: {
    apply: 'Apply',
    button: 'Link',
    remove: 'Remove',
    url: 'Link address',
  },
  marks: {
    bold: 'Bold',
    code: 'Code',
    highlight: 'Highlight',
    italic: 'Italic',
    strikethrough: 'Strikethrough',
    underline: 'Underline',
  },
  notifications: 'Notifications',
  numberedList: 'Numbered list',
  placeholder: 'Start writing the document',
  quote: 'Quote',
  readingTime: (minutes) => `${minutes} min read`,
  saveState: { saved: 'Saved', unsaved: 'Unsaved changes' },
  shortcuts: {
    markdownRules: [
      { id: 'h1', label: 'Heading 1', syntax: '#' },
      { id: 'h2', label: 'Heading 2', syntax: '##' },
      { id: 'h3', label: 'Heading 3', syntax: '###' },
      { id: 'quote', label: 'Quote', syntax: '>' },
      { id: 'bullet', label: 'Bulleted list', syntax: '-' },
      { id: 'numbered', label: 'Numbered list', syntax: '1.' },
    ],
    markdownTitle: 'Markdown at the start of the line, followed by Space',
    shortcutList: [
      { id: 'bold', keys: ['Ctrl', 'B'], label: 'Bold' },
      { id: 'italic', keys: ['Ctrl', 'I'], label: 'Italic' },
      { id: 'underline', keys: ['Ctrl', 'U'], label: 'Underline' },
      { id: 'strike', keys: ['Ctrl', 'Shift', 'X'], label: 'Strikethrough' },
      { id: 'code', keys: ['Ctrl', 'E'], label: 'Code' },
      { id: 'highlight', keys: ['Ctrl', 'Shift', 'H'], label: 'Highlight' },
      { id: 'undo', keys: ['Ctrl', 'Z'], label: 'Undo' },
      { id: 'redo', keys: ['Ctrl', 'Shift', 'Z'], label: 'Redo' },
    ],
    shortcutsTitle: 'Keyboard',
    spaceKey: 'Space',
    title: 'Writing shortcuts',
    trigger: 'Shortcuts',
  },
  taskList: 'To-do list',
  titleLabel: 'Document title',
  toolbar: 'Document formatting',
  viewMode: 'Read-only',
  words: (count) => `${count} ${count === 1 ? 'word' : 'words'}`,
}

export function resolveRichTextEditor1Labels(
  labels: Partial<RichTextEditor1Labels> = {},
): RichTextEditor1Labels {
  const defaults = defaultRichTextEditor1Labels
  return {
    ...defaults,
    ...labels,
    align: { ...defaults.align, ...labels.align },
    blocks: { ...defaults.blocks, ...labels.blocks },
    clear: { ...defaults.clear, ...labels.clear },
    copy: { ...defaults.copy, ...labels.copy },
    history: { ...defaults.history, ...labels.history },
    link: { ...defaults.link, ...labels.link },
    marks: { ...defaults.marks, ...labels.marks },
    saveState: { ...defaults.saveState, ...labels.saveState },
    shortcuts: { ...defaults.shortcuts, ...labels.shortcuts },
  }
}
