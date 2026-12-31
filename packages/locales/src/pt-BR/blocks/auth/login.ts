import { authCommonLabels } from './shared/auth'
import type { Login1Labels } from '@tc96/blocks/auth/login/login-1/types'
import type { Login10Labels } from '@tc96/blocks/auth/login/login-10/types'
import type { Login2Labels } from '@tc96/blocks/auth/login/login-2/types'
import type { Login3Labels } from '@tc96/blocks/auth/login/login-3/types'
import type { Login4Labels } from '@tc96/blocks/auth/login/login-4/types'
import type { Login5Labels } from '@tc96/blocks/auth/login/login-5/types'
import type { Login6Labels } from '@tc96/blocks/auth/login/login-6/types'
import type { Login7Labels } from '@tc96/blocks/auth/login/login-7/types'
import type { Login8Labels } from '@tc96/blocks/auth/login/login-8/types'
import type { Login9Labels } from '@tc96/blocks/auth/login/login-9/types'

export const login1Labels: Login1Labels = {
  ...authCommonLabels,
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  remember: 'Lembrar de mim',
  signup: 'Criar conta',
  submit: 'Entrar',
  title: 'Entrar',
}

export const login10Labels: Login10Labels = {
  ...authCommonLabels,
  asideDescription:
    'Organize clientes, tarefas e conversas do time em um só lugar.',
  asideHeading: 'Todo o seu trabalho, em um só lugar',
  asideLabel: 'Sobre o produto',
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  footerLinks: 'Links do rodapé',
  forgotPassword: 'Esqueceu a senha?',
  noAccount: 'Não tem uma conta?',
  providersSeparator: 'ou continue com',
  showTestimonial: (name) => `Mostrar depoimento de ${name}`,
  signup: 'Criar conta',
  submit: 'Entrar',
  testimonials: 'Depoimentos de clientes',
  title: 'Bem-vindo de volta',
}

export const login2Labels: Login2Labels = {
  description: 'Informe seu e-mail e sua senha para acessar a conta.',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  password: authCommonLabels.password,
  showPassword: authCommonLabels.showPassword,
  submit: 'Entrar',
  title: 'Entrar',
}

export const login3Labels: Login3Labels = {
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

export const login4Labels: Login4Labels = {
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  didNotReceive: 'Não recebeu o e-mail?',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  passwordLogin: 'Entrar com senha',
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: authCommonLabels.providersSeparator,
  resend: 'Reenviar link',
  resendIn: (seconds) => `Reenviar em ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `Enviamos um link para entrar para ${destination}.`
      : 'Enviamos um link para entrar para o seu e-mail.',
  sentTitle: 'Verifique seu e-mail',
  submit: 'Enviar link',
  title: 'Entrar com link',
}

export const login5Labels: Login5Labels = {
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

export const login6Labels: Login6Labels = {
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

export const login7Labels: Login7Labels = {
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

export const login8Labels: Login8Labels = {
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  email: authCommonLabels.email,
  emailHint: 'Seu link de acesso vale por 15 minutos.',
  errorTitle: authCommonLabels.errorTitle,
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: 'ou continue com',
  submit: 'Enviar link de acesso',
  title: 'Entrar na sua conta',
}

export const login9Labels: Login9Labels = {
  asideLabel: 'Depoimento de cliente',
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  email: authCommonLabels.email,
  emailHint: 'Seu link de acesso vale por 15 minutos.',
  errorTitle: authCommonLabels.errorTitle,
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: 'ou continue com',
  rating: (stars) => `Avaliação: ${stars} de 5 estrelas`,
  submit: 'Enviar link de acesso',
  title: 'Entrar na sua conta',
}
