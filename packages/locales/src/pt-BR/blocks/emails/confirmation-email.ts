export const confirmationEmail1Labels = {
  description: 'Falta confirmar este endereço para ativar a sua conta.',
  expires: (hours: number) => `O link vale por ${hours} horas.`,
  fallback: 'Se o botão não abrir, copie e cole este link no navegador:',
  greeting: (name: string) => `Olá, ${name}!`,
  ignore: 'Se você não criou uma conta, ignore esta mensagem.',
  submit: 'Confirmar e-mail',
  title: 'Confirme seu e-mail',
}
