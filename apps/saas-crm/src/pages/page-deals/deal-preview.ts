import type { RecordPreview1TaskSchema } from '@tc96/blocks/application/record-preview/record-preview-1'
import type { CrmLead } from '@tc96/blocks/data/crm/crm-3'
import type { RecordPreviewValue } from '@tc96/ui/web'

const statusOfStage: Record<string, 'done' | 'todo'> = {
  contrato: 'done',
  novo: 'todo',
}

export const previewValueOf = (
  deal: CrmLead,
): RecordPreviewValue<RecordPreview1TaskSchema> => ({
  info: { createdBy: deal.ownerId, id: deal.id },
  properties: {
    owner: deal.ownerId,
    priority: deal.tagIds.includes('quente') ? 'high' : 'medium',
    status: statusOfStage[deal.stageId] ?? 'in-progress',
    tags: deal.tagIds.includes('quente') ? ['urgent'] : [],
  },
  schedule: { due: deal.nextActionAt },
})
