import { campaigns3Definition } from '@tc96/blocks/data/campaigns/campaigns-3/campaigns-3-definition'
import { toPtBr } from '../../../../config/translate.ts'
import { campaignTexts } from '../../../records/shared/campaign-texts.ts'

export const campaigns3DefinitionPtBr = toPtBr(campaigns3Definition, {
  ...campaignTexts,
  'From {start}': 'Desde {start}',
})
