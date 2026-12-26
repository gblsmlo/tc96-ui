import {
  authCommonLabels,
  authNewPasswordLabels,
} from '../../shared/auth-texts.ts'
import type { Signup1Labels } from '@tc96/blocks/auth/signup/signup-1/types'

const labels: Signup1Labels = {
  ...authCommonLabels,
  ...authNewPasswordLabels,
  description: 'Preencha os dados para começar.',
  hasAccount: 'Já tem uma conta?',
  login: 'Entrar',
  name: 'Nome',
  privacy: 'Política de Privacidade',
  providersSeparator: 'ou registre com e-mail e senha',
  submit: 'Criar conta',
  terms: 'Termos de Uso',
  termsAnd: 'e a',
  termsLead: 'Ao criar a conta você concorda com os',
  title: 'Criar conta',
}

export const signup1PtBr = { labels }
