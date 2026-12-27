import type { RecordSingleCrm4Props } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { fn } from 'storybook/test'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'

type Notes = NonNullable<RecordSingleCrm4Props['notes']>

const crmNotes = (
  placeholder: string,
  defaultValue: Notes['defaultValue'],
): Notes => ({
  ...richTextEditorPtBr,
  'aria-label': 'Anotações',
  defaultValue,
  onValueChange: fn(),
  placeholder,
})

export const companyNotes = crmNotes(
  "Escreva sobre esta empresa ou digite '/' para blocos",
  [
    {
      children: [
        {
          text: 'Produz para redes de mercado e tem duas unidades. A compra passa ',
        },
        { bold: true, text: 'pela diretoria e pelo financeiro' },
        { text: '.' },
      ],
      type: 'p',
    },
  ],
)

export const personNotes = crmNotes(
  "Escreva sobre esta pessoa ou digite '/' para blocos",
  [
    {
      children: [
        { text: 'Prefere falar ' },
        { bold: true, text: 'por e-mail, pela manhã' },
        { text: '. Leva a proposta pronta para a diretoria.' },
      ],
      type: 'p',
    },
  ],
)

export const opportunityNotes = crmNotes(
  "Escreva sobre esta oportunidade ou digite '/' para blocos",
  [
    {
      children: [
        {
          text: 'Plano anual com implantação em duas unidades. A diretoria decide ',
        },
        { bold: true, text: 'até o fim de novembro' },
        { text: '.' },
      ],
      type: 'p',
    },
  ],
)
