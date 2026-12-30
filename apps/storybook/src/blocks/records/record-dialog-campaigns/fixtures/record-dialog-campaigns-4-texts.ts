import { recordDialogCampaigns4Schema } from '@tc96/blocks/records/record-dialog'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'

export const recordDialogCampaigns4PtBr = {
  displayLabels: ptBRPropertyLabels,
  schema: toPtBr(recordDialogCampaigns4Schema, {
    ...campaignDialogTexts,
    Active: 'Ativo',
    Archived: 'Arquivado',
  }),
}
