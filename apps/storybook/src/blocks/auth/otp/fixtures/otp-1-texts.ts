import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Otp1Labels } from '@tc96/blocks/auth/otp/otp-1/types'

const labels: Otp1Labels = {
  code: 'Código de verificação',
  description: (length, destination) =>
    destination
      ? `Enviamos um código de ${length} dígitos para ${destination}.`
      : `Enviamos um código de ${length} dígitos.`,
  didNotReceive: 'Não recebeu o código?',
  digit: (position, total) => `Dígito ${position} de ${total}`,
  errorTitle: authCommonLabels.errorTitle,
  resend: 'Reenviar código',
  resendIn: (seconds) => `Reenviar em ${seconds}s`,
  submit: 'Verificar',
  title: 'Verifique seu código',
}

export const otp1PtBr = { labels }
