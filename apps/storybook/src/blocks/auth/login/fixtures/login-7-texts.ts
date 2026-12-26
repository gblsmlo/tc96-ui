import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login7Labels } from '@tc96/blocks/auth/login/login-7/types'

const labels: Login7Labels = {
  ...authCommonLabels,
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  footerLinksLabel: 'Links do rodapé',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  providersSeparator: 'ou continue com',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login7PtBr = { labels }
