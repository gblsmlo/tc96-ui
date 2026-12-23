import type { RecordPreview1MatterSchema } from '@tc96/blocks/application/record-preview/record-preview-1'
import type { LegalMatter } from '@tc96/blocks/data/legal/legal-1'
import type { RecordPreviewValue } from '@tc96/ui/web'
import type { MatterFiles } from '../../api/matters.ts'

export const previewValueOf = (
  matter: LegalMatter,
  { documents, fees }: MatterFiles,
): RecordPreviewValue<RecordPreview1MatterSchema> => ({
  documents,
  fees,
  info: { createdBy: matter.ownerId, id: matter.id },
  lawsuit: { court: matter.court, instance: matter.instance },
  parties: { client: matter.clients[0] ?? null, pole: matter.pole },
  properties: {
    area: matter.area,
    number: matter.number,
    owner: matter.ownerId,
    phase: matter.phaseId,
    tags: matter.tagIds,
  },
})
