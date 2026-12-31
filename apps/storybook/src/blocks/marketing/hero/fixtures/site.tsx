import {
  ChartLineUpIcon,
  HexagonIcon,
  PlugsConnectedIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import type { NavbarLinksItem } from '@tc96/patterns'

export const site = {
  href: '#inicio',
  logo: <HexagonIcon className="size-5" weight="fill" />,
  loginHref: '#entrar',
  name: 'Orbit',
  privacyHref: '#privacidade',
  signupHref: '#cadastro',
  termsHref: '#termos',
}

export const siteLinks: NavbarLinksItem[] = [
  {
    groups: [
      {
        links: [
          {
            description: 'Acompanhe resultados em tempo real.',
            href: '#analises',
            icon: <ChartLineUpIcon aria-hidden="true" />,
            label: 'Análises',
          },
          {
            description: 'Conecte as ferramentas que você já usa.',
            href: '#integracoes',
            icon: <PlugsConnectedIcon aria-hidden="true" />,
            label: 'Integrações',
          },
          {
            description: 'Controle quem acessa cada informação.',
            href: '#seguranca',
            icon: <ShieldCheckIcon aria-hidden="true" />,
            label: 'Segurança',
          },
        ],
      },
    ],
    label: 'Produto',
  },
  {
    groups: [
      {
        links: [
          {
            description: 'Veja as vagas abertas.',
            href: '#carreiras',
            icon: <UsersThreeIcon aria-hidden="true" />,
            label: 'Carreiras',
          },
        ],
      },
    ],
    label: 'Empresa',
  },
  { href: '#precos', label: 'Preços' },
]
