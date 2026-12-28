import { defaultCampaignNumbersLabels } from '@tc96/blocks/widgets/campaign-widget/shared/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignTexts } from '../../../records/shared/campaign-texts.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const campaignNumbersPtBr = {
  labels: {
    ...toPtBr(defaultCampaignNumbersLabels, {
      ...campaignTexts,
      'Cost per contract': 'Custo por contrato',
      'Could not load the numbers': 'Não foi possível carregar os números',
    }),
    ...widgetLoadLabels,
  },
  locale: 'pt-BR',
}
