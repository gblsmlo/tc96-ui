import { authCommonLabels, authNewPasswordLabels } from './shared/auth'
import type { ResetPassword1Labels } from '@tc96/blocks/auth/reset-password/reset-password-1/types'
import type { ResetPassword2Labels } from '@tc96/blocks/auth/reset-password/reset-password-2/types'
import type { ResetPassword6Labels } from '@tc96/blocks/auth/reset-password/reset-password-6/types'

export const resetPassword1Labels: ResetPassword1Labels = {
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

export const resetPassword2Labels: ResetPassword2Labels = {
  ...authNewPasswordLabels,
  backToLogin: 'Voltar para entrar',
  description: 'Escolha uma nova senha para a sua conta.',
  errorTitle: authCommonLabels.errorTitle,
  expiredDescription:
    'Este link de redefinição expirou. Solicite um novo para continuar.',
  expiredTitle: 'Link expirado',
  expiringSoon: 'Falta menos de um minuto para este link expirar.',
  hidePassword: authCommonLabels.hidePassword,
  linkExpiresIn: (time) => `Este link expira em ${time}`,
  newPassword: 'Nova senha',
  requestNewLink: 'Solicitar novo link',
  requestNewLinkIn: (time) => `Solicitar novamente em ${time}`,
  showPassword: authCommonLabels.showPassword,
  submit: 'Redefinir senha',
  title: 'Redefinir senha',
}

export const resetPassword6Labels: ResetPassword6Labels = {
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
