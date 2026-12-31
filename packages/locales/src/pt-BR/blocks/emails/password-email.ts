export const passwordEmail1Labels = {
  changedAt: (date: string) => `A troca foi feita em ${date}.`,
  fallback: 'Se o botão não abrir, copie e cole este link no navegador:',
  greeting: (name: string) => `Olá, ${name}!`,
  notYou: 'Se não foi você, redefina a senha agora para proteger a conta.',
  submit: 'Redefinir senha',
  title: 'Sua senha foi alterada',
}

export const passwordEmail2Labels = {
  description: 'Recebemos um pedido para trocar a senha da sua conta.',
  expires: (minutes: number) => `O link vale por ${minutes} minutos.`,
  fallback: 'Se o botão não abrir, copie e cole este link no navegador:',
  greeting: (name: string) => `Olá, ${name}!`,
  ignore: 'Se você não fez o pedido, ignore esta mensagem: a senha não muda.',
  submit: 'Criar nova senha',
  title: 'Redefina sua senha',
}
