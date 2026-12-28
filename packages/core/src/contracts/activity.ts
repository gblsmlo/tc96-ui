export const activityCommentVariantNames = ['card', 'plain'] as const
export type ActivityCommentContractVariant =
  (typeof activityCommentVariantNames)[number]

export const activityPartNames = [
  'ActivityGroup',
  'ActivityItem',
  'ActivitySentence',
  'ActivityComment',
] as const
export type ActivityPartName = (typeof activityPartNames)[number]

export interface ActivityContractPerson {
  imageUrl?: string
  label: string
}

export interface ActivityGroupContractProps {
  label?: string
}

export interface ActivityItemContractProps {
  person?: ActivityContractPerson
}

export interface ActivitySentenceContractProps {
  actor: string
  object?: string
  preposition?: string
  subject?: string
  time?: string
  verb?: string
}

export interface ActivityCommentContractProps {
  actor: string
  time?: string
  variant?: ActivityCommentContractVariant
  verb?: string
}
