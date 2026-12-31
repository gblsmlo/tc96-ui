import figma from '@thesvg/icons/figma'
import linear from '@thesvg/icons/linear'
import notion from '@thesvg/icons/notion'
import sentry from '@thesvg/icons/sentry'
import slack from '@thesvg/icons/slack'
import stripe from '@thesvg/icons/stripe'

const logoUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export const ecosystem = {
  caption: 'Feito para a sua stack',
  description:
    'Ligue as ferramentas do seu time e dê aos agentes acesso aos serviços de que eles precisam em cada etapa do trabalho.',
  eyebrow: 'Seu ecossistema',
  features: ['Integrações ativas', 'Pronto para agentes', 'Padrões abertos'],
  primaryAction: { href: '#conectar', label: 'Conectar' },
  secondaryAction: { href: '#integracoes', label: 'Ver integrações' },
  title: 'Conecte as ferramentas do seu time',
}

export const integrations = [
  {
    cell: 'col-start-2 row-start-2',
    logoUrl: logoUrl(slack.svg),
    name: 'Slack',
  },
  {
    cell: 'col-start-4 row-start-1',
    logoUrl: logoUrl(figma.svg),
    name: 'Figma',
  },
  {
    cell: 'col-start-3 row-start-3',
    logoUrl: logoUrl(notion.svg),
    name: 'Notion',
  },
  {
    cell: 'col-start-5 row-start-2',
    logoUrl: logoUrl(linear.svg),
    name: 'Linear',
  },
  {
    cell: 'col-start-1 row-start-4',
    logoUrl: logoUrl(stripe.svg),
    name: 'Stripe',
  },
  {
    cell: 'col-start-4 row-start-4',
    logoUrl: logoUrl(sentry.svg),
    name: 'Sentry',
  },
]
