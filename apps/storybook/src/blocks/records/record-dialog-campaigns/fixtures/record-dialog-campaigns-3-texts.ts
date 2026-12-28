import { recordDialogCampaigns3Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-3'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'

export const recordDialogCampaigns3PtBr = {
  displayLabels: ptBRPropertyLabels,
  schema: toPtBr(recordDialogCampaigns3Schema, {
    ...campaignDialogTexts,
    Active: 'Ativo',
    Archived: 'Arquivado',
    Ended: 'Encerrado',
    Paused: 'Pausado',
  }),
}
