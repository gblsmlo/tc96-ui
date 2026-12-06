import { createDocumentsViewSettings } from './documents-schema-ui'
import { resolveDocumentsLabels } from './labels'
import type { DocumentsLabelsOverride } from './types'

/** What a consumer changes in its own Documents Exibição menu; every field falls back to the block default. */
export interface DocumentsViewSettingsOptions {
  /** Texts of the block, as passed to its `labels`; the keys left out keep the block default. */
  labels?: DocumentsLabelsOverride
}

/**
 * Builds the Exibição menu of `Documents` for a consumer's `schema-ui.ts`:
 * only what differs from the block default is passed, and the result is data
 * to hand to `viewSettingsSchema`.
 */
export function defineDocumentsViewSettings({
  labels,
}: Readonly<DocumentsViewSettingsOptions> = {}) {
  return createDocumentsViewSettings(resolveDocumentsLabels(labels))
}

/**
 * The default Exibição menu of `Documents`, with the default texts. A consumer
 * spreads it into its own `schema-ui.ts` and passes the result as
 * `viewSettingsSchema`.
 */
export const documentsViewSettingsSchema = defineDocumentsViewSettings()
