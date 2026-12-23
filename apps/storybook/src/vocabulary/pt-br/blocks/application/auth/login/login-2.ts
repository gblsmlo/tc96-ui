import { authCommonLabels } from '../shared.ts'
import type { Login2Labels } from '@tc96/blocks/application/auth/login/login-2/types'

const labels: Login2Labels = {
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  password: authCommonLabels.password,
  showPassword: authCommonLabels.showPassword,
  submit: 'Entrar',
  title: 'Entrar',
}

export const login2PtBr = { labels }
