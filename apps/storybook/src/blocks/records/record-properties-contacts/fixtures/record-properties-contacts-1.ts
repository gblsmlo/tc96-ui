import { BuildingsIcon, HashIcon } from '@phosphor-icons/react'
import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'

const contactTexts = recordSingleContact1Texts.properties

export const contactSchema = defineRecordProperties({
  properties: [
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: contactTexts.properties.phone.label,
    },
    {
      id: 'email',
      copyable: true,
      icon: 'email',
      kind: 'email',
      label: contactTexts.properties.email.label,
    },
    {
      id: 'company',
      allowEmpty: true,
      icon: 'company',
      kind: 'select',
      label: contactTexts.properties.company.label,
      placeholder: contactTexts.properties.company.placeholder,
      searchable: true,
    },
    {
      id: 'taxId',
      copyable: true,
      icon: 'number',
      kind: 'text',
      label: contactTexts.properties.taxId.label,
    },
    {
      id: 'tags',
      icon: 'tags',
      display: 'count',
      kind: 'tags',
      label: contactTexts.properties.tags.label,
    },
  ],
})

export const contactIcons = { company: BuildingsIcon, number: HashIcon }

export const contactOptions = {
  company: [
    { label: 'Colégio Exemplo', value: 'colegio' },
    { label: 'Padaria Exemplo Ltda.', value: 'padaria' },
    { label: 'Clínica Exemplo', value: 'clinica' },
  ],
  tags: [
    { label: 'Cliente', value: 'Cliente' },
    { label: 'Consumidor', value: 'Consumidor' },
  ],
}

export const contactValue: RecordPropertiesValue<typeof contactSchema> = {
  company: 'colegio',
  email: 'helena@exemplo.com',
  phone: '+5511955550187',
  tags: ['Cliente'],
  taxId: '000.000.001-91',
}
