import { authCommonLabels, authNewPasswordLabels } from './auth-shared.ts'
import type { Signup6Labels } from '@tc96/blocks/application/auth/signup/signup-6/types'

const labels: Signup6Labels = {
  ...authCommonLabels,
  ...authNewPasswordLabels,
  description: 'Preencha os dados para criar a sua conta.',
  hasAccount: 'Já tem uma conta?',
  login: 'Entrar',
  mediaLabel: 'Apresentação do produto',
  name: 'Nome',
  privacy: 'Política de Privacidade',
  providersSeparator: 'ou continue com',
  submit: 'Criar conta',
  terms: 'Termos de Uso',
  termsAnd: 'e a',
  termsLead: 'Ao criar a conta você concorda com os',
  title: 'Criar conta',
}

export const signup6PtBr = { labels }
