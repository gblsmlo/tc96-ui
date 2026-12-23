import { authCommonLabels, authNewPasswordLabels } from './auth-shared.ts'
import type { ResetPassword6Labels } from '@tc96/blocks/application/auth/reset-password/reset-password-6/types'

const labels: ResetPassword6Labels = {
  ...authNewPasswordLabels,
  backToLogin: 'Voltar para entrar',
  description: 'Escolha uma nova senha para a sua conta.',
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  mediaLabel: 'Apresentação do produto',
  newPassword: 'Nova senha',
  showPassword: authCommonLabels.showPassword,
  submit: 'Redefinir senha',
  title: 'Redefinir senha',
}

export const resetPassword6PtBr = { labels }
