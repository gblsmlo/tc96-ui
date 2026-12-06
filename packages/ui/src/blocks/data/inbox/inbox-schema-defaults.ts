import { createInboxViewSettings } from './inbox-schema-ui'
import { resolveInboxLabels } from './labels'
import type { InboxLabelsOverride } from './types'

/** What a consumer changes in its own Inbox Exibição menu; every field falls back to the block default. */
export interface InboxViewSettingsOptions {
  /** Texts of the block, as passed to its `labels`; the keys left out keep the block default. */
  labels?: InboxLabelsOverride
}

/**
 * Builds the Exibição menu of `Inbox` for a consumer's `schema-ui.ts`: only
 * what differs from the block default is passed, and the result is data to
 * hand to `viewSettingsSchema`.
 */
export function defineInboxViewSettings({
  labels,
}: Readonly<InboxViewSettingsOptions> = {}) {
  return createInboxViewSettings(resolveInboxLabels(labels))
}

/**
 * The default Exibição menu of `Inbox`, with the default texts, the sort and
 * every filter.
 */
export const inboxViewSettingsSchema = defineInboxViewSettings()
