import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { ForgotPassword2Labels } from '@tc96/blocks/auth/forgot-password/forgot-password-2/types'

const labels: ForgotPassword2Labels = {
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

export const forgotPassword2PtBr = { labels }
