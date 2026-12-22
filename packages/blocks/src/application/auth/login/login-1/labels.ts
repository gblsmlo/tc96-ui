import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login1Labels } from './types'

export const defaultLogin1Labels: Login1Labels = {
  ...defaultAuthCommonLabels,
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  remember: 'Lembrar de mim',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}
