import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { MagicLink6Labels } from '@tc96/blocks/auth/magic-link/magic-link-6/types'

const labels: MagicLink6Labels = {
  description: 'Informe seu e-mail e enviaremos um link de acesso.',
  didNotReceive: 'Não recebeu o e-mail?',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  mediaLabel: 'Apresentação do produto',
  noAccount: 'Não tem uma conta?',
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: 'ou continue com',
  resend: 'Reenviar link',
  resendIn: (seconds) => `Reenviar em ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `Enviamos um link de acesso para ${destination}.`
      : 'Enviamos um link de acesso para o seu e-mail.',
  sentTitle: 'Verifique seu e-mail',
  signup: 'Criar conta',
  submit: 'Enviar link de acesso',
  title: 'Entrar com link',
  useAnotherEmail: 'Usar outro e-mail',
}

export const magicLink6PtBr = { labels }
