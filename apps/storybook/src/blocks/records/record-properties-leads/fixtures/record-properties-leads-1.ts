import { recordSingleCrm1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const leadTexts = recordSingleCrm1Texts.properties

export const leadSchema = defineRecordProperties({
  properties: [
    {
      id: 'stage',
      icon: 'phase',
      kind: 'select',
      label: leadTexts.properties.stage.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: leadTexts.properties.owner.label,
    },
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: leadTexts.properties.phone.label,
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: leadTexts.properties.amount.label,
    },
    {
      id: 'source',
      icon: 'link',
      kind: 'select',
      label: leadTexts.properties.source.label,
    },
    {
      id: 'tags',
      icon: 'tags',
      display: 'count',
      kind: 'tags',
      label: leadTexts.properties.tags.label,
    },
  ],
})

const teamMembers = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const leadOptions = {
  owner: teamMembers,
  source: [
    { label: 'Redes sociais', value: 'Redes sociais' },
    { label: 'Indicação', value: 'Indicação' },
  ],
  stage: [
    { label: 'Novo', value: 'Novo' },
    { label: 'Qualificação', value: 'Qualificação' },
    { label: 'Proposta', value: 'Proposta' },
    { label: 'Ganho', value: 'Ganho' },
  ],
  tags: [
    { label: 'Pix', value: 'Pix' },
    { label: 'Banco', value: 'Banco' },
  ],
}

export const leadValue: RecordPropertiesValue<typeof leadSchema> = {
  amount: 600000,
  owner: 'bruno',
  phone: '+551155550142',
  source: 'Redes sociais',
  stage: 'Qualificação',
  tags: ['Pix'],
}
