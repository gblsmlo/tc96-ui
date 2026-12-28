import { defaultCampaignWidget1Labels } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-1/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignTexts } from '../../../records/shared/campaign-texts.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const campaignWidget1PtBr = {
  labels: {
    ...toPtBr(defaultCampaignWidget1Labels, {
      ...campaignTexts,
      'Could not load the numbers': 'Não foi possível carregar os números',
    }),
    ...widgetLoadLabels,
  },
  locale: 'pt-BR',
}
