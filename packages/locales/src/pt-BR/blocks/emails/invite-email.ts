export const inviteEmail1Labels = {
  description: (role: string) => `Você vai entrar como ${role}.`,
  expires: (days: number) => `O convite vale por ${days} dias.`,
  fallback: 'Se o botão não abrir, copie e cole este link no navegador:',
  greeting: (name: string) => `Olá, ${name}!`,
  ignore: 'Se você não esperava este convite, ignore esta mensagem.',
  submit: 'Aceitar convite',
  title: (inviter: string, workspace: string) =>
    `${inviter} convidou você para a equipe ${workspace}`,
}
