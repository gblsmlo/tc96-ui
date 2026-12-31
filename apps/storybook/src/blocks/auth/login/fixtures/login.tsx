import { FingerprintIcon, KeyIcon } from '@phosphor-icons/react'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import { type Provider, providers } from '../../fixtures/auth.tsx'

export const login3Testimonial = {
  author: 'Ana Souza, diretora de operações na Acme',
  quote: 'Em uma semana, o time passou a resolver tudo em um só lugar.',
}

export const login5Methods = [
  {
    icon: <FingerprintIcon aria-hidden="true" />,
    id: 'passkey',
    label: 'Entrar com chave de acesso',
  },
  { icon: <KeyIcon aria-hidden="true" />, id: 'sso', label: 'Entrar com SSO' },
]

export const login7FooterLinks = [
  { href: '/privacy', label: 'Privacidade' },
  { href: '/terms', label: 'Termos' },
  { href: '/status', label: vocabulary.property.status },
]

export const login8Tagline = 'Tudo o que o seu time precisa, em um só lugar.'

export const login9Testimonial = {
  initials: 'AS',
  name: 'Ana Souza',
  quote: 'Em uma semana, o time passou a resolver tudo em um só lugar.',
  rating: 5,
  role: 'Diretora de operações na Acme',
}

export const login9Customers = {
  names: ['Globex', 'Initech', 'Umbrella', 'Hooli'],
  title: 'Usado por times de mais de 2.000 empresas',
}

export const login10Providers: Provider[] = [
  ...providers,
  { id: 'microsoft', label: 'Microsoft' },
]

export const login10Testimonials = [
  {
    initials: 'AS',
    name: 'Ana Souza',
    quote: 'Em uma semana, o time passou a resolver tudo em um só lugar.',
    role: 'Diretora de operações na Acme',
  },
  {
    initials: 'BL',
    name: 'Bruno Lima',
    quote: 'Cortamos pela metade o tempo de resposta aos clientes.',
    role: 'Gerente de suporte na Nimbus',
  },
  {
    initials: 'CR',
    name: 'Carla Rocha',
    quote: 'Agora cada vendedor sabe exatamente qual é o próximo passo.',
    role: 'Head de vendas na Orbita',
  },
]

export const login10Proof = {
  rating: 'Nota 5 de 5',
  text: 'Mais de 2.000 times confiam na Acme',
}

export const login10Footer = {
  copyright: '© 2026 Acme',
  links: [
    { href: '/terms', label: 'Termos' },
    { href: '/privacy', label: 'Privacidade' },
    { href: '/help', label: 'Ajuda' },
  ],
}
