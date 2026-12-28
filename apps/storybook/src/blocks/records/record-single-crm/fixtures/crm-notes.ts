import type { RecordSingleCrm4Props } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'

type Notes = NonNullable<RecordSingleCrm4Props['notes']>

export type CrmNotesValue = NonNullable<Notes['defaultValue']>

export const crmNotes = (placeholder: string): Notes => ({
  ...richTextEditorPtBr,
  'aria-label': 'Anotações',
  placeholder,
})

export const companyNotes: CrmNotesValue = [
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
]

export const personNotes: CrmNotesValue = [
  {
    children: [
      { text: 'Prefere falar ' },
      { bold: true, text: 'por e-mail, pela manhã' },
      { text: '. Leva a proposta pronta para a diretoria.' },
    ],
    type: 'p',
  },
]

export const opportunityNotes: CrmNotesValue = [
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
]

export const leadNotes: CrmNotesValue = [
  {
    children: [
      {
        text: 'Caiu em um golpe do Pix e quer o valor de volta. Falta ',
      },
      { bold: true, text: 'o extrato do banco' },
      { text: ' para seguir com a contestação.' },
    ],
    type: 'p',
  },
]
