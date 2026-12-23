import { authCommonLabels, authNewPasswordLabels } from '../shared.ts'
import type { ResetPassword1Labels } from '@tc96/blocks/application/auth/reset-password/reset-password-1/types'

const labels: ResetPassword1Labels = {
  ...authNewPasswordLabels,
  backToLogin: 'Voltar para entrar',
  description: 'Escolha uma nova senha para a sua conta.',
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  newPassword: 'Nova senha',
  showPassword: authCommonLabels.showPassword,
  submit: 'Redefinir senha',
  title: 'Redefinir senha',
}

export const resetPassword1PtBr = { labels }
