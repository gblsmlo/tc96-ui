import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { ResetPassword1Labels } from './types'

export const defaultResetPassword1Labels: ResetPassword1Labels = {
  ...defaultAuthNewPasswordLabels,
  backToLogin: 'Voltar para entrar',
  description: 'Escolha uma nova senha para a sua conta.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  hidePassword: defaultAuthCommonLabels.hidePassword,
  newPassword: 'Nova senha',
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Redefinir senha',
  title: 'Redefinir senha',
}
