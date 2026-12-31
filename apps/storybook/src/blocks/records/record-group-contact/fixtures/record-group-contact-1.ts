import { recordGroupContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-contact'
import { defineRecordGroup, type RecordGroupListItem } from '@tc96/patterns'

export const contactSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: recordGroupContact1Texts.labels,
  title: recordGroupContact1Texts.title,
})

export const mainContact: readonly RecordGroupListItem[] = [
  {
    id: 'marta-vilela',
    href: '/pessoas/marta-vilela',
    text: 'Diretora de operações',
    title: 'Marta Vilela',
  },
  {
    id: 'email',
    href: 'mailto:marta@exemplo.com.br',
    icon: 'email',
    title: 'marta@exemplo.com.br',
  },
  {
    id: 'phone',
    href: 'tel:+551155550188',
    icon: 'phone',
    title: '+55 11 5555 0188',
  },
]
