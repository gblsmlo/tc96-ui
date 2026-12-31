import { authCommonLabels } from './shared/auth'
import type { ForgotPassword1Labels } from '@tc96/blocks/auth/forgot-password/forgot-password-1/types'
import type { ForgotPassword2Labels } from '@tc96/blocks/auth/forgot-password/forgot-password-2/types'
import type { ForgotPassword6Labels } from '@tc96/blocks/auth/forgot-password/forgot-password-6/types'

export const forgotPassword1Labels: ForgotPassword1Labels = {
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

export const forgotPassword2Labels: ForgotPassword2Labels = {
  description:
    'Informe seu e-mail e enviaremos um link para redefinir a senha.',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  sentDescription: (destination) =>
    destination
      ? `Enviamos um link para redefinir a senha para ${destination}.`
      : 'Enviamos um link para redefinir a senha para o seu e-mail.',
  sentTitle: 'Verifique seu e-mail',
  submit: 'Enviar link',
  title: 'Esqueceu a senha?',
}

export const forgotPassword6Labels: ForgotPassword6Labels = {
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
