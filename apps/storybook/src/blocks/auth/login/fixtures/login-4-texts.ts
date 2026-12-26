import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login4Labels } from '@tc96/blocks/auth/login/login-4/types'

const labels: Login4Labels = {
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  didNotReceive: 'Não recebeu o e-mail?',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  passwordLogin: 'Entrar com senha',
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: authCommonLabels.providersSeparator,
  resend: 'Reenviar link',
  resendIn: (seconds) => `Reenviar em ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `Enviamos um link para entrar para ${destination}.`
      : 'Enviamos um link para entrar para o seu e-mail.',
  sentTitle: 'Verifique seu e-mail',
  submit: 'Enviar link',
  title: 'Entrar com link',
}

export const login4PtBr = { labels }
