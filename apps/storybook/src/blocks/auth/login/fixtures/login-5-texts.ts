import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login5Labels } from '@tc96/blocks/auth/login/login-5/types'

const labels: Login5Labels = {
  backToMethods: 'Outras formas de entrar',
  description: 'Escolha como você quer acessar a conta.',
  email: authCommonLabels.email,
  emailDescription: 'Informe seu e-mail e sua senha para acessar a conta.',
  emailMethod: 'E-mail e senha',
  emailTitle: 'Entrar com e-mail',
  errorTitle: authCommonLabels.errorTitle,
  forgotPassword: 'Esqueceu a senha?',
  hidePassword: authCommonLabels.hidePassword,
  methodsGroup: 'Formas de entrar',
  noAccount: 'Não tem uma conta?',
  password: authCommonLabels.password,
  showPassword: authCommonLabels.showPassword,
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login5PtBr = { labels }
