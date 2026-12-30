import { recordDialogLeads1Schema } from '@tc96/blocks/records/record-dialog'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogLeads1PtBr = {
  displayLabels: ptBRPropertyLabels,
  schema: toPtBr(recordDialogLeads1Schema, {
    'Add next action': 'Adicionar próxima ação',
    'Add source': 'Adicionar origem',
    Call: 'Ligar',
    Contacted: 'Contatado',
    'Create lead': 'Criar lead',
    'Follow up': 'Fazer follow-up',
    'Give the lead a title.': 'Dê um título ao lead.',
    'Lead title': 'Título do lead',
    'New lead': 'Novo lead',
    'Next action': 'Próxima ação',
    Outbound: 'Prospecção ativa',
    Qualified: 'Qualificado',
    'Schedule meeting': 'Agendar reunião',
    'Send email': 'Enviar e-mail',
    'Send proposal': 'Enviar proposta',
  }),
  titleAncestor: 'Leads',
}
