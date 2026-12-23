import type { RichTextEditor4Labels } from './types'

export const defaultRichTextEditor4Labels: RichTextEditor4Labels = {
  blocks: {
    blockquote: 'Quote',
    h2: 'Section heading',
    h3: 'Subheading',
  },
  comments: {
    cancel: 'Cancel',
    composer: 'Write a comment',
    empty: 'Select a passage of the text to open a thread.',
    list: 'Threads',
    new: 'Comment',
    newThread: 'New thread',
    open: 'Open',
    openThread: (quote) => `Open thread about "${quote}"`,
    reopen: 'Reopen',
    reopened: 'Thread reopened',
    replies: (count) => (count === 1 ? '1 message' : `${count} messages`),
    reply: 'Reply',
    replyComposer: 'Write a reply',
    resolve: 'Resolve',
    resolved: 'Thread resolved',
    resolvedBadge: 'Resolved',
    send: 'Send',
    showResolved: 'Show resolved',
    thread: 'Thread',
    unanchored: 'The commented passage was removed',
    undo: 'Undo resolution',
  },
  editor: 'Product specification',
  online: {
    label: 'Online',
    merged: (names) =>
      `The edits from ${names.join(', ')} were merged into the document.`,
    offline: (queued) =>
      queued === 0
        ? 'You are offline. Your edits stay in the queue until you are back.'
        : `You are offline. ${queued} ${queued === 1 ? 'edit is waiting' : 'edits are waiting'} in the queue.`,
    synced: 'Synced. No edits from other people arrived.',
  },
  presence: {
    follow: (name) => `Follow the cursor of ${name}`,
    following: (name) => `Following ${name}`,
    group: 'People in this document',
    person: (name, status) => `${name}, ${status}`,
    status: {
      editing: 'Editing',
      idle: 'Away',
      viewing: 'Viewing',
    },
    stopFollowing: 'Stop following',
    summary: ({ editing, idle, viewing }) =>
      [
        editing > 0 ? `${editing} editing` : null,
        viewing > 0 ? `${viewing} viewing` : null,
        idle > 0 ? `${idle} away` : null,
      ]
        .filter(Boolean)
        .join(', '),
    you: 'You',
  },
  placeholder: "Type '/' for blocks",
  replay: 'Play',
  slashMenu: 'Blocks',
  slashMenuEmpty: 'No blocks with that name',
  title: 'Real-time specification',
  tools: {
    blockType: 'Block type',
    bulletList: 'Bulleted list',
    comment: 'Comment on passage',
    format: 'Document formatting',
    numberedList: 'Numbered list',
    paragraph: 'Text',
  },
}
