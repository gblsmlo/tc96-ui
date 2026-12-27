import type {
  ChatAction,
  ChatStartLabels,
  ChatStartOptions,
} from '../shared/types'

export type ChatInit3Action = ChatAction

/** Texts of `ChatInit3`; every key has an English default. */
export interface ChatInit3Labels extends ChatStartLabels {
  actions: string
}

export interface ChatInit3Props extends ChatStartOptions {
  /** Actions of the platform under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions: readonly ChatInit3Action[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit3Labels>
}
