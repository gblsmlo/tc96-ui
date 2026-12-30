import { recordDialogContacts1Schema } from '@tc96/blocks/records/record-dialog'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogContacts1PtBr = {
  displayLabels: {
    ...ptBRPropertyLabels,
    select: {
      ...ptBRPropertyLabels.select,
      create: 'Criar com este nome',
    },
  },
  schema: toPtBr(recordDialogContacts1Schema, {
    'Add a tag': 'Adicionar uma tag',
    'Contact name': 'Nome do contato',
    'Create contact': 'Criar contato',
    Customer: 'Cliente',
    'Decision maker': 'Decisor',
    'Document type': 'Tipo de documento',
    'Give the contact a name.': 'Dê um nome ao contato.',
    'New contact': 'Novo contato',
    'No stage': 'Sem etapa',
    Qualified: 'Qualificado',
  }),
  titleAncestor: 'Contatos',
}
