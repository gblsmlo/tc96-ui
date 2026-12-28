import { recordSingleCampaigns1Schemas } from '@tc96/blocks/records/record-single-campaigns/record-single-campaigns-1'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignDialogTexts } from '../../shared/campaign-texts.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleCampaigns1SchemasPtBr = toPtBr(
  recordSingleCampaigns1Schemas,
  {
    ...emailActivityTexts,
    ...campaignDialogTexts,
    Activate: 'Ativar',
    'Add ad set, ad or form': 'Adicionar conjunto, anúncio ou formulário',
    'Loading structure': 'Carregando estrutura',
    'No ads yet': 'Nenhum anúncio ainda',
    'No ad sets or forms yet': 'Nenhum conjunto ou formulário ainda',
    Structure: 'Estrutura',
  },
)
