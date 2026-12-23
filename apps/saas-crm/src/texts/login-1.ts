import { authCommonLabels } from './auth-shared.ts'
import type { Login1Labels } from '@tc96/blocks/application/auth/login/login-1/types'

const labels: Login1Labels = {
  ...authCommonLabels,
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  remember: 'Lembrar de mim',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login1PtBr = { labels }
