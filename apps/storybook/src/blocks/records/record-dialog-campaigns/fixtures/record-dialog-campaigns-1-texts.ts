import {
  defaultRecordDialogCampaigns1Labels,
  recordDialogCampaigns1Schema,
} from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-1'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'

export const recordDialogCampaigns1PtBr = {
  displayLabels: ptBRPropertyLabels,
  labels: toPtBr(defaultRecordDialogCampaigns1Labels, {
    'The end comes before the start.': 'O término vem antes do início.',
  }),
  schema: toPtBr(recordDialogCampaigns1Schema, campaignDialogTexts),
}
