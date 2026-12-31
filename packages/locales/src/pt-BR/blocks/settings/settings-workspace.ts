import { settingsLoadLabels } from './shared/settings'

export const settingsWorkspace1Labels = {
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
  workspaceDescription: (name: string) =>
    `Detalhes que todos os membros de ${name} veem.`,
  workspaceTitle: 'Workspace',
}

export const settingsWorkspace2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os membros',
  loading: 'Carregando membros',
  actions: (name: string) => `Ações de ${name}`,
  invitationMeta: (role: string, sent: string) => `${role} · Enviado ${sent}`,
  invitationsTitle: 'Convites pendentes',
  invite: 'Convidar membros',
  memberRole: (name: string) => `Papel de ${name}`,
  owner: 'Proprietário',
  pending: 'Pendente',
  removeMember: 'Remover do workspace',
  resendInvitation: 'Reenviar convite',
  revokeInvitation: 'Revogar convite',
  seats: (used: number, limit: number, plan: string) =>
    `${used} de ${limit} vagas usadas no plano ${plan}.`,
  title: 'Membros',
}

const organizationKinds = {
  family: 'Família',
  solo: 'Solo',
}

const organizationDescriptions = {
  family:
    'Uma família divide uma casa, e cada pessoa mantém seus próprios workspaces separados.',
  solo: 'Uma pessoa, só com workspaces separados.',
}

const splitRules = {
  custom: 'Nós escolhemos: a casa define a parte de cada pessoa',
  equal: 'Igual: cada pessoa paga a mesma parte',
  income: 'Pela renda: cada pessoa paga na proporção do que ganha',
}

export const settingsWorkspace3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os workspaces',
  loading: 'Carregando workspaces',
  actions: (name: string) => `Ações de ${name}`,
  agreement: 'Acordo da casa',
  archive: 'Arquivar',
  becomeFamily: 'Virar família',
  changeMembers: 'Alterar',
  changeMembersOf: (name: string) => `Alterar quem participa de ${name}`,
  default: 'Padrão',
  emptyDescription: 'Crie um para manter o seu dinheiro à parte da casa.',
  emptyTitle: 'Nenhum workspace separado ainda',
  homeDescription:
    'Dividida pela família: quem participa vê as contas, os cartões e o orçamento dela.',
  homeTitle: 'Casa',
  makeDefault: 'Tornar padrão',
  members: 'Quem participa',
  monthStartDay: 'Dia em que o mês começa',
  monthStartDayOf: (name: string) => `Dia em que o mês de ${name} começa`,
  monthStartDayOption: (day: number) => `Dia ${day}`,
  newWorkspace: 'Novo workspace separado',
  organizationDescription: (kind: 'family' | 'solo') =>
    organizationDescriptions[kind],
  organizationKind: (kind: 'family' | 'solo') => organizationKinds[kind],
  organizationTitle: 'Organização',
  privateDescription:
    'Um workspace separado é só seu. Ninguém mais da organização o vê.',
  privateMembers: 'Só você',
  privateTitle: 'Separados',
  rename: 'Renomear',
  split: 'Divisão dos gastos',
  splitNotSet: 'Ainda sem acordo',
  splitRule: (rule: 'income' | 'custom' | 'equal') => splitRules[rule],
}
