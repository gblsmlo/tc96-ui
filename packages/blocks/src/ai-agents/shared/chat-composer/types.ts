import type { ReactNode } from 'react'

export type ChatChipKind = 'file' | 'link' | 'page'

export interface ChatChip {
  /** Icon of the item, in place of the one of its `kind`. */
  icon?: ReactNode
  id: string
  kind?: ChatChipKind
  label: string
}

export interface ChatModel {
  description?: string
  id: string
  label: string
}

export interface ChatAttachAction {
  icon?: ReactNode
  id: string
  label: string
}

/** A source of the workspace the model may read, such as a drive or a repository. */
export interface ChatConnector {
  /** Whether the model may use the connector in this conversation. */
  enabled: boolean
  icon?: ReactNode
  id: string
  label: string
}

/** Texts of the composer the chat blocks share. */
export interface ChatComposerLabels {
  attach: string
  /** Heading of the connectors in the attach menu. */
  connectors?: string
  chips: string
  model: string
  prompt: string
  promptPlaceholder: string
  removeChip: (label: string) => string
  send: string
}

/** Props of a chat block that reach its composer unchanged. */
export interface ChatComposerOptions {
  /** Entries of the attach menu. */
  attachActions?: readonly ChatAttachAction[] | undefined
  /** Context items attached to the draft, shown as removable chips. */
  chips?: readonly ChatChip[] | undefined
  /** Connectors listed under the attach actions, each with a switch. */
  connectors?: readonly ChatConnector[] | undefined
  /** Id of the selected model. */
  model?: string | undefined
  /** Models the model menu offers. */
  models?: readonly ChatModel[] | undefined
  /** Called with the id of the attach action the user picked. */
  onAttach?: ((actionId: string) => void) | undefined
  /** Called with the id of the context chip the user removes. */
  onChipRemove?: ((chipId: string) => void) | undefined
  /** Called with the id of the connector and its new state when the user switches it. */
  onConnectorChange?:
    ((connectorId: string, enabled: boolean) => void) | undefined
  /** Called with the id of the model the user picks. */
  onModelChange?: ((modelId: string) => void) | undefined
}
