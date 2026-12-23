import { authCommonLabels } from './auth-shared.ts'
import type { ForgotPassword6Labels } from '@tc96/blocks/application/auth/forgot-password/forgot-password-6/types'

const labels: ForgotPassword6Labels = {
  backToLogin: 'Voltar para entrar',
  description:
    'Informe seu e-mail e enviaremos um link para redefinir a senha.',
  didNotReceive: 'Não recebeu o e-mail?',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  mediaLabel: 'Apresentação do produto',
  resend: 'Reenviar e-mail',
  resendIn: (seconds) => `Reenviar em ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `Enviamos um link para redefinir a senha para ${destination}.`
      : 'Enviamos um link para redefinir a senha para o seu e-mail.',
  sentTitle: 'Verifique seu e-mail',
  submit: 'Enviar link',
  title: 'Esqueceu a senha?',
}

export const forgotPassword6PtBr = { labels }
