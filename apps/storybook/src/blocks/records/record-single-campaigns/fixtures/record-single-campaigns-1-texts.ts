import { recordSingleCampaigns1Schemas } from '@tc96/blocks/records/record-single-campaigns/record-single-campaigns-1'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleCampaigns1Labels = {
  ...recordSingleLabels,
  emptyAdSet: 'Nenhum anúncio ainda',
}

export const recordSingleCampaigns1SchemasPtBr = toPtBr(
  recordSingleCampaigns1Schemas,
  {
    ...emailActivityTexts,
    ...campaignDialogTexts,
    'Add ad set or ad': 'Adicionar conjunto ou anúncio',
    'Loading ad sets': 'Carregando conjuntos',
    'Loading forms': 'Carregando formulários',
    'No ad sets yet': 'Nenhum conjunto de anúncios ainda',
    'No forms yet': 'Nenhum formulário ainda',
  },
)
