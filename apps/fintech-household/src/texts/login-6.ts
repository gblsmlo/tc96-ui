import { authCommonLabels } from './auth-shared.ts'
import type { Login6Labels } from '@tc96/blocks/application/auth/login/login-6/types'

const labels: Login6Labels = {
  ...authCommonLabels,
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  forgotPassword: 'Esqueceu a senha?',
  mediaLabel: 'Apresentação do produto',
  noAccount: 'Não tem uma conta?',
  providersSeparator: 'ou continue com',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login6PtBr = { labels }
