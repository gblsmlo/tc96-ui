import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { ForgotPassword1Labels } from '@tc96/blocks/auth/forgot-password/forgot-password-1/types'

const labels: ForgotPassword1Labels = {
  backToLogin: 'Voltar para entrar',
  description:
    'Informe seu e-mail e enviaremos um link para redefinir a senha.',
  didNotReceive: 'Não recebeu o e-mail?',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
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

export const forgotPassword1PtBr = { labels }
