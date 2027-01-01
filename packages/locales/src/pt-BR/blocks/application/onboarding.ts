export const onboarding1Labels = {
  back: 'Voltar',
  invitationsLater: 'Convide o time quando quiser.',
  invitationsSent: 'O time já foi convidado por e-mail.',
  members: {
    description: 'Convide por e-mail. Dá para chamar mais gente depois.',
    part: 'Time',
    title: 'Quem trabalha com você?',
  },
  name: {
    description: 'É assim que o time vai ver você.',
    placeholder: 'Ana Ribeiro',
    part: 'Você',
    title: 'Como podemos chamar você?',
  },
  next: 'Avançar',
  organization: {
    description: 'Pode ser o nome da empresa ou do time.',
    placeholder: 'Acme Labs',
    part: 'Organização',
    title: 'Qual é o nome da sua organização?',
  },
  progress: 'Progresso do cadastro',
  progressText: (current: number, total: number) =>
    `Pergunta ${current} de ${total}`,
  skip: 'Ignorar por agora',
  start: 'Entrar',
  successTitle: (organization: string) => `Tudo certo com ${organization}`,
}

export const onboardingInviteLabels = {
  alreadyInvited: 'Esta pessoa já foi convidada.',
  email: 'E-mail',
  emailPlaceholder: 'nome@empresa.com',
  invite: 'Convidar',
  invited: 'Pessoas convidadas',
  remove: (email: string) => `Remover ${email}`,
  roleOf: (email: string) => `Acesso de ${email}`,
  roles: {
    admin: 'Administrador',
    member: 'Membro',
    viewer: 'Leitor',
  },
}

export const onboarding2Labels = {
  accountHint: 'Como o time vai ver você.',
  accountPart: 'Você',
  accountTitle: 'Perfil',
  address: 'Endereço',
  description: 'Faça na ordem que preferir. Cada parte é salva separada.',
  done: 'Concluído',
  email: 'E-mail',
  lastName: 'Sobrenome',
  membersHint: 'Ninguém foi convidado ainda.',
  membersInvited: (total: number) =>
    total === 1 ? '1 pessoa convidada' : `${total} pessoas convidadas`,
  membersPart: 'Time',
  membersTitle: 'Convide o time',
  name: 'Nome',
  organizationHint: 'Nome e endereço que todos usam.',
  organizationPart: 'Organização',
  organizationTitle: 'Dados da organização',
  progress: 'Progresso da configuração',
  progressText: (current: number, total: number) =>
    `Parte ${current} de ${total}`,
  save: 'Salvar e continuar',
  skip: 'Pular',
  skipAndSave: 'Pular e salvar',
  start: 'Começar a usar',
  title: 'Prepare sua organização',
}
