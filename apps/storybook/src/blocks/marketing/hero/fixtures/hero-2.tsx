import { PlugsConnectedIcon, SquaresFourIcon } from '@phosphor-icons/react'
import type {
  Hero2Action,
  Hero2Feature,
  Hero2Integration,
} from '@tc96/blocks/marketing/hero/hero-2'
import type { IconModule } from '@thesvg/icons'
import figma from '@thesvg/icons/figma'
import linear from '@thesvg/icons/linear'
import notion from '@thesvg/icons/notion'
import sentry from '@thesvg/icons/sentry'
import slack from '@thesvg/icons/slack'
import stripe from '@thesvg/icons/stripe'

const logo = (icon: IconModule) => (
  <img
    alt=""
    src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(icon.svg)}`}
  />
)

export const hero2Actions: Hero2Action[] = [
  {
    href: '#conectar',
    icon: <PlugsConnectedIcon aria-hidden="true" />,
    id: 'connect',
    label: 'Conectar',
  },
  {
    href: '#integracoes',
    icon: <SquaresFourIcon aria-hidden="true" />,
    id: 'browse',
    label: 'Ver integrações',
  },
]

export const hero2Features: Hero2Feature[] = [
  { id: 'live', label: 'Integrações ativas' },
  { id: 'agents', label: 'Pronto para agentes' },
  { id: 'open', label: 'Padrões abertos' },
]

export const hero2Integrations: Hero2Integration[] = [
  { id: 'slack', logo: logo(slack), name: 'Slack' },
  { id: 'figma', logo: logo(figma), name: 'Figma' },
  { id: 'notion', logo: logo(notion), name: 'Notion' },
  { id: 'linear', logo: logo(linear), name: 'Linear' },
  { id: 'stripe', logo: logo(stripe), name: 'Stripe' },
  { id: 'sentry', logo: logo(sentry), name: 'Sentry' },
]
