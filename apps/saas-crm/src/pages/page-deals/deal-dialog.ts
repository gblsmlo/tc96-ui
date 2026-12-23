import type { RecordDialogLeads1Values } from '@tc96/blocks/application/record-dialog/leads/record-dialog-leads-1'
import type { CrmLeadsOrigin, CrmLeadsStage } from '@tc96/blocks/data/crm/crm-3'
import type { NewDeal } from '../../api/deals.ts'

export const stageOptionsFrom = (stages: readonly CrmLeadsStage[]) =>
  stages.map(({ id, label }) => ({ label, value: id }))

const originOfSource: Record<
  NonNullable<RecordDialogLeads1Values['source']>,
  CrmLeadsOrigin
> = {
  ads: 'paid-ads',
  event: 'event',
  outbound: 'other',
  referral: 'referral',
  website: 'website',
}

const nextActionLabels: Record<
  NonNullable<RecordDialogLeads1Values['nextAction']>,
  string
> = {
  call: 'Ligar',
  email: 'Enviar e-mail',
  'follow-up': 'Fazer follow-up',
  meeting: 'Agendar reunião',
  proposal: 'Enviar proposta',
}

export const dealFrom = ({
  nextAction,
  ownerId,
  source,
  stage,
  title,
}: RecordDialogLeads1Values): NewDeal => ({
  nextAction: nextAction && nextActionLabels[nextAction],
  origin: source ? originOfSource[source] : 'other',
  ownerId,
  stageId: stage,
  title,
})
