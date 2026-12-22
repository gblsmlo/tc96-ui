import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogLeads1Labels } from './types'

export const defaultRecordDialogLeads1Labels: RecordDialogLeads1Labels = {
  addNextAction: 'Adicionar próxima ação',
  addSource: 'Adicionar origem',
  cancel: 'Cancelar',
  createMore: 'Criar mais',
  description: 'Descrição',
  descriptionPlaceholder: 'Adicionar descrição...',
  nextAction: 'Próxima ação',
  nextActionCall: 'Ligar',
  nextActionEmail: 'Enviar e-mail',
  nextActionFollowUp: 'Fazer follow-up',
  nextActionMeeting: 'Agendar reunião',
  nextActionProposal: 'Enviar proposta',
  noOwner: 'Sem responsável',
  owner: propertyLabels.owner,
  saveFailed: 'Não foi possível salvar.',
  source: 'Origem',
  sourceAds: 'Anúncio',
  sourceEvent: 'Evento',
  sourceOutbound: 'Prospecção ativa',
  sourceReferral: 'Indicação',
  sourceWebsite: 'Site',
  stage: propertyLabels.stage,
  stageContacted: 'Contatado',
  stageNew: 'Novo',
  stageQualified: 'Qualificado',
  submit: 'Criar lead',
  submitting: 'Criando',
  title: 'Título',
  titleAncestor: 'Leads',
  titlePlaceholder: 'Título do lead',
  titleText: 'Novo lead',
}

export function resolveRecordDialogLeads1Labels(
  labels: Partial<RecordDialogLeads1Labels> | undefined,
): RecordDialogLeads1Labels {
  return { ...defaultRecordDialogLeads1Labels, ...labels }
}
