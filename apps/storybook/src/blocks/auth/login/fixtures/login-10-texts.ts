import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login10Labels } from '@tc96/blocks/auth/login/login-10/types'

const labels: Login10Labels = {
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

export const login10PtBr = { labels }
