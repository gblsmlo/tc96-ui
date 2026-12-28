import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type {
  SettingsWorkspace3Labels,
  SettingsWorkspace3OrganizationKind,
  SettingsWorkspace3SplitRule,
} from '@tc96/blocks/settings/settings-workspace/settings-workspace-3/types'

const organizationKinds: Record<SettingsWorkspace3OrganizationKind, string> = {
  family: 'Família',
  solo: 'Solo',
}

const organizationDescriptions: Record<
  SettingsWorkspace3OrganizationKind,
  string
> = {
  family:
    'Uma família divide uma casa, e cada pessoa mantém seus próprios workspaces separados.',
  solo: 'Uma pessoa, só com workspaces separados.',
}

const splitRules: Record<SettingsWorkspace3SplitRule, string> = {
  custom: 'Nós escolhemos: a casa define a parte de cada pessoa',
  equal: 'Igual: cada pessoa paga a mesma parte',
  income: 'Pela renda: cada pessoa paga na proporção do que ganha',
}

const labels: SettingsWorkspace3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os workspaces',
  loading: 'Carregando workspaces',
  actions: (name) => `Ações de ${name}`,
  agreement: 'Acordo da casa',
  archive: 'Arquivar',
  becomeFamily: 'Virar família',
  changeMembers: 'Alterar',
  changeMembersOf: (name) => `Alterar quem participa de ${name}`,
  default: 'Padrão',
  emptyDescription: 'Crie um para manter o seu dinheiro à parte da casa.',
  emptyTitle: 'Nenhum workspace separado ainda',
  homeDescription:
    'Dividida pela família: quem participa vê as contas, os cartões e o orçamento dela.',
  homeTitle: 'Casa',
  makeDefault: 'Tornar padrão',
  members: 'Quem participa',
  monthStartDay: 'Dia em que o mês começa',
  monthStartDayOf: (name) => `Dia em que o mês de ${name} começa`,
  monthStartDayOption: (day) => `Dia ${day}`,
  newWorkspace: 'Novo workspace separado',
  organizationDescription: (kind) => organizationDescriptions[kind],
  organizationKind: (kind) => organizationKinds[kind],
  organizationTitle: 'Organização',
  privateDescription:
    'Um workspace separado é só seu. Ninguém mais da organização o vê.',
  privateMembers: 'Só você',
  privateTitle: 'Separados',
  rename: 'Renomear',
  split: 'Divisão dos gastos',
  splitNotSet: 'Ainda sem acordo',
  splitRule: (rule) => splitRules[rule],
}

export const settingsWorkspace3PtBr = { labels }
