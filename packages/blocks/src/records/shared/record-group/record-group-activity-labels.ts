/** Texts of the fields and the button of `RecordGroupActivity`, with English defaults. */
export interface RecordGroupActivityLabels {
  /** Accessible name of the comment field. */
  comment: string
  /** Shown under the field when the app rejects the comment; the text stays in it. */
  commentError: string
  /** Placeholder of the comment field. */
  commentPlaceholder: string
  /** Accessible name of the button that sends the comment. */
  commentSubmit: string
  /** Text of the button that loads more activities. */
  loadMore: string
  /** Accessible name of the button that mentions a person. */
  mention: string
  /** Placeholder of the field of an answer. */
  replyPlaceholder: string
  /** Accessible name of the reply button and of its field, from who wrote the comment. */
  replyTo: (name: string) => string
}

export const defaultRecordGroupActivityLabels: RecordGroupActivityLabels = {
  comment: 'Comment',
  commentError: 'Could not send it. The text is still here: try again.',
  commentPlaceholder: 'Comment or mention with @',
  commentSubmit: 'Comment',
  loadMore: 'See more',
  mention: 'Mention a person',
  replyPlaceholder: 'Write a reply',
  replyTo: (name) => `Reply to ${name}`,
}
