import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login3Labels } from '@tc96/blocks/auth/login/login-3/types'

const labels: Login3Labels = {
  ...authCommonLabels,
  asideLabel: 'Informações sobre o produto',
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  remember: 'Lembrar de mim',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login3PtBr = { labels }
