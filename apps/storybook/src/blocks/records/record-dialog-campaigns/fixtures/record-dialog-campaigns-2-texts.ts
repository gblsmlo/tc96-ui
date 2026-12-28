import {
  defaultRecordDialogCampaigns2Labels,
  recordDialogCampaigns2Schema,
} from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-2'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'

export const recordDialogCampaigns2PtBr = {
  displayLabels: ptBRPropertyLabels,
  labels: toPtBr(defaultRecordDialogCampaigns2Labels, {
    'The end comes before the start.': 'O término vem antes do início.',
  }),
  schema: toPtBr(recordDialogCampaigns2Schema, {
    ...campaignDialogTexts,
    Active: 'Ativo',
    Archived: 'Arquivado',
    Ended: 'Encerrado',
    Paused: 'Pausado',
  }),
}
