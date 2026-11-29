import {
  CalendarPlusIcon,
  EnvelopeSimpleIcon,
  SignatureIcon,
  TargetIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupAutomation1Labels,
  RecordGroupAutomation1Trigger,
} from '@tc96/ui/blocks/application/record-group/automation/record-group-automation-1'
import { shellLabels } from './shell.tsx'

export const recordTriggers: readonly RecordGroupAutomation1Trigger[] = [
  { icon: SignatureIcon, id: 'contract', label: 'Gerar contrato' },
  { icon: EnvelopeSimpleIcon, id: 'documents', label: 'Solicitar documentos' },
  { icon: CalendarPlusIcon, id: 'appointment', label: 'Agendar consulta' },
  { icon: UserPlusIcon, id: 'contact', label: 'Criar contato' },
  { icon: TargetIcon, id: 'lead', label: 'Criar Lead' },
]

export const triggerLabels: Partial<RecordGroupAutomation1Labels> = {
  ...shellLabels,
  empty: 'Nenhuma ação ainda',
  loading: 'Carregando ações',
  title: 'Ações',
}
