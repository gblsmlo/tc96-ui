import { settingsLoadLabels } from './shared/settings'
import type { SettingsWorkspace1Labels } from '@tc96/blocks/settings/settings-workspace/settings-workspace-1/types'
import type { SettingsWorkspace2Labels } from '@tc96/blocks/settings/settings-workspace/settings-workspace-2/types'
import type {
  SettingsWorkspace3Labels,
  SettingsWorkspace3OrganizationKind,
  SettingsWorkspace3SplitRule,
} from '@tc96/blocks/settings/settings-workspace/settings-workspace-3/types'

export const settingsWorkspace1Labels: SettingsWorkspace1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o workspace',
  loading: 'Carregando workspace',
  dangerTitle: 'Zona de perigo',
  deleteDescription:
    'Exclui todos os registros e remove o acesso de todos os membros',
  deleteTitle: 'Excluir workspace',
  deleteWorkspace: 'Excluir workspace',
  logoDescription: 'Exibido na barra lateral e nos e-mails de convite',
  logoTitle: 'Logo',
  nameLabel: 'Nome do workspace',
  timeZoneDescription: 'Usado em prazos, relatórios e e-mails agendados',
  timeZoneLabel: 'Fuso horário',
  uploadLogo: 'Enviar logo',
  urlDescription: 'Alterar quebra os links compartilhados antes',
  urlLabel: 'URL do workspace',
  urlPrefix: 'app.example.com/',
  workspaceDescription: (name) =>
    `Detalhes que todos os membros de ${name} veem.`,
  workspaceTitle: 'Workspace',
}

export const settingsWorkspace2Labels: SettingsWorkspace2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os membros',
  loading: 'Carregando membros',
  actions: (name) => `Ações de ${name}`,
  invitationMeta: (role, sent) => `${role} · Enviado ${sent}`,
  invitationsTitle: 'Convites pendentes',
  invite: 'Convidar membros',
  memberRole: (name) => `Papel de ${name}`,
  owner: 'Proprietário',
  pending: 'Pendente',
  removeMember: 'Remover do workspace',
  resendInvitation: 'Reenviar convite',
  revokeInvitation: 'Revogar convite',
  seats: (used, limit, plan) =>
    `${used} de ${limit} vagas usadas no plano ${plan}.`,
  title: 'Membros',
}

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

export const settingsWorkspace3Labels: SettingsWorkspace3Labels = {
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
