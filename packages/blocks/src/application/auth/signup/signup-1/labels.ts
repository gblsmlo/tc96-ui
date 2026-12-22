import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { Signup1Labels } from './types'

export const defaultSignup1Labels: Signup1Labels = {
  ...defaultAuthCommonLabels,
  ...defaultAuthNewPasswordLabels,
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
