import { recordSingleLegal1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const lawsuitTexts = recordSingleLegal1Texts.properties

export const lawsuitSchema = defineRecordProperties({
  properties: [
    {
      id: 'plaintiff',
      icon: 'person',
      kind: 'text',
      label: lawsuitTexts.properties.plaintiff.label,
      readOnly: true,
    },
    {
      id: 'defendant',
      icon: 'person',
      kind: 'text',
      label: lawsuitTexts.properties.defendant.label,
      readOnly: true,
    },
    {
      id: 'phase',
      icon: 'phase',
      kind: 'select',
      label: lawsuitTexts.properties.phase.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: lawsuitTexts.properties.owner.label,
    },
    {
      id: 'contract',
      icon: 'contract',
      kind: 'select',
      label: lawsuitTexts.properties.contract.label,
    },
    {
      id: 'tags',
      icon: 'tags',
      display: 'count',
      kind: 'tags',
      label: lawsuitTexts.properties.tags.label,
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

export const lawsuitOptions = {
  contract: [{ label: 'Honorários 2026/031', value: 'Honorários 2026/031' }],
  owner: teamMembers,
  phase: [
    { label: 'Conhecimento', value: 'Conhecimento' },
    { label: 'Réplica', value: 'Réplica' },
    { label: 'Instrução', value: 'Instrução' },
    { label: 'Sentença', value: 'Sentença' },
  ],
  tags: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Banco', value: 'Banco' },
    { label: 'Pix', value: 'Pix' },
  ],
}

export const lawsuitValue: RecordPropertiesValue<typeof lawsuitSchema> = {
  contract: 'Honorários 2026/031',
  defendant: 'Banco Exemplo S.A.',
  owner: 'marina',
  phase: 'Réplica',
  plaintiff: 'Helena Siqueira',
  tags: ['Consumidor', 'Banco'],
}
