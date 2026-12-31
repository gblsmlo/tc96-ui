import { authCommonLabels, authNewPasswordLabels } from './shared/auth'
import type { Signup1Labels } from '@tc96/blocks/auth/signup/signup-1/types'
import type { Signup2Labels } from '@tc96/blocks/auth/signup/signup-2/types'
import type { Signup3Labels } from '@tc96/blocks/auth/signup/signup-3/types'
import type { Signup6Labels } from '@tc96/blocks/auth/signup/signup-6/types'

export const signup1Labels: Signup1Labels = {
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

export const signup2Labels: Signup2Labels = {
  ...authNewPasswordLabels,
  description: 'Preencha os dados para começar.',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  name: 'Nome',
  password: authCommonLabels.password,
  showPassword: authCommonLabels.showPassword,
  submit: 'Criar conta',
  title: 'Criar conta',
}

export const signup3Labels: Signup3Labels = {
  ...authCommonLabels,
  brandsGroup: 'Empresas que usam o produto',
  description: 'Sem cartão de crédito. Cancele quando quiser.',
  email: 'E-mail de trabalho',
  hasAccount: 'Já tem uma conta?',
  heading: 'Tudo o que seu time precisa para vender mais',
  login: 'Entrar',
  passwordPlaceholder: 'Mínimo de 8 caracteres',
  pitch:
    'Centralize clientes, negócios e conversas e acompanhe cada etapa do funil.',
  privacy: 'Política de Privacidade',
  providersGroup: 'Criar conta com outro serviço',
  providersSeparator: 'OU',
  submit: 'Começar teste grátis',
  terms: 'Termos de Uso',
  termsAnd: 'e a',
  termsLead: 'Ao criar a conta você concorda com os',
  title: 'Comece seu teste de 14 dias',
}

export const signup6Labels: Signup6Labels = {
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
