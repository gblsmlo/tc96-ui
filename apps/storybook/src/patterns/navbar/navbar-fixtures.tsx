import {
  ChartLineUpIcon,
  GitBranchIcon,
  HexagonIcon,
  PlugsConnectedIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  TagIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  type NavbarBreadcrumbItem,
  NavbarCenter,
  type NavbarCenterProps,
  NavbarEnd,
  type NavbarLinksItem,
  type NavbarNotification,
  type NavbarOptionGroup,
  type NavbarPerson,
  type NavbarProps,
  NavbarRow,
  type NavbarSearchGroup,
  NavbarStart,
  type NavbarUser,
  NavbarUserMenu,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import type { ReactNode } from 'react'
import { navbarPtBr } from '../../vocabulary/pt-br/patterns/navbar.ts'

export const user: NavbarUser = { email: 'ana@example.com', name: 'Ana Lima' }

export const people: NavbarPerson[] = [
  { id: 'ana', name: 'Ana Lima' },
  { id: 'bruno', name: 'Bruno Reis' },
  { id: 'carla', name: 'Carla Dias' },
  { id: 'davi', name: 'Davi Melo' },
  { id: 'elisa', name: 'Elisa Rocha' },
]

export const breadcrumbs: NavbarBreadcrumbItem[] = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#atlas', label: 'Atlas' },
  { label: 'Visão geral' },
]

export const searchGroups: NavbarSearchGroup[] = [
  {
    items: [
      { label: 'Painel', value: '#painel' },
      { label: 'Relatórios', value: '#relatorios' },
    ],
    value: 'Páginas',
  },
]

export const notifications: NavbarNotification[] = [
  {
    description: 'O relatório mensal está pronto.',
    id: 'report',
    time: 'há 5 min',
    title: 'Relatório gerado',
    unread: true,
  },
  { id: 'invite', time: 'ontem', title: 'Convite aceito' },
]

export const organizationOptions: NavbarOptionGroup[] = [
  {
    label: 'Organização',
    options: [
      { id: 'orbit', label: 'Orbit' },
      { id: 'nuvem', label: 'Nuvem Digital' },
    ],
  },
]

export const projectOptions: NavbarOptionGroup[] = [
  {
    label: 'Projeto',
    options: [
      { id: 'atlas', label: 'Atlas' },
      { id: 'boreal', label: 'Boreal' },
    ],
  },
]

export const environmentOptions: NavbarOptionGroup[] = [
  {
    label: 'Ambiente',
    options: [
      { id: 'production', label: 'Produção', tone: 'success' },
      { id: 'staging', label: 'Homologação', tone: 'warning' },
    ],
  },
]

export const branchOptions: NavbarOptionGroup[] = [
  {
    label: 'Branches',
    options: [
      { icon: <GitBranchIcon aria-hidden="true" />, id: 'main', label: 'main' },
    ],
  },
  {
    label: 'Tags',
    options: [
      { icon: <TagIcon aria-hidden="true" />, id: 'v1', label: 'v1.0.0' },
    ],
  },
]

export const repositoryOptions: NavbarOptionGroup[] = [
  {
    label: 'Branches',
    options: [
      {
        badge: <Badge variant="secondary">Padrão</Badge>,
        icon: <GitBranchIcon aria-hidden="true" />,
        id: 'main',
        label: 'main',
      },
      {
        icon: <GitBranchIcon aria-hidden="true" />,
        id: 'saved-filters',
        label: 'feat/filtros-salvos',
      },
    ],
  },
  {
    label: 'Tags',
    options: [
      { icon: <TagIcon aria-hidden="true" />, id: 'v1-4', label: 'v1.4.0' },
    ],
  },
  {
    label: 'Deploys',
    options: [
      {
        icon: <RocketLaunchIcon aria-hidden="true" />,
        id: 'production',
        label: 'producao',
      },
    ],
  },
]

export const serviceOptions: NavbarOptionGroup[] = [
  {
    label: 'Serviço',
    options: [
      { id: 'models', label: 'Modelos' },
      { id: 'payments', label: 'Pagamentos' },
    ],
  },
]

export const sourceOptions: NavbarOptionGroup[] = [
  {
    label: 'Fonte de sincronização',
    options: [
      { id: 'figma', label: 'Variáveis do Figma' },
      { id: 'repository', label: 'Repositório do tema' },
    ],
  },
]

export const refreshOptions = [
  { label: 'Desligado', value: 'off' },
  { label: '30 s', value: '30s' },
  { label: '1 min', value: '1m' },
]

export const methodOptions = [
  { label: 'GET', value: 'GET' },
  { label: 'POST', value: 'POST' },
  { label: 'DELETE', value: 'DELETE' },
]

export const siteLinks: NavbarLinksItem[] = [
  {
    groups: [
      {
        label: 'Plataforma',
        links: [
          {
            description: 'Acompanhe os números do time',
            href: '#painel',
            label: 'Painel',
          },
          {
            description: 'Compare períodos e exporte',
            href: '#relatorios',
            label: 'Relatórios',
          },
        ],
      },
    ],
    label: 'Produto',
  },
  { href: '#precos', label: 'Preços' },
]

export const siteMenu: NavbarLinksItem[] = [
  {
    groups: [
      {
        label: 'Plataforma',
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
        ],
      },
      {
        label: 'Confiança',
        links: [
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
        label: 'Sobre nós',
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

export interface ComposedNavbarProps
  extends
    Pick<NavbarProps, 'labels' | 'renderLink'>,
    Pick<NavbarCenterProps, 'align'> {
  center?: ReactNode
  end?: ReactNode
  row?: ReactNode
  start?: ReactNode
}

/** The bar with one arg for each slot; the start and the end are those of `Default` until a story replaces them. */
export function ComposedNavbar({
  align,
  center,
  end = <NavbarUserMenu user={user} />,
  row,
  start = (
    <NavbarBrand
      logo={<HexagonIcon className="size-5" weight="fill" />}
      name="Orbit"
    />
  ),
  ...navbar
}: Readonly<ComposedNavbarProps>) {
  return (
    <Navbar {...navbarPtBr} {...navbar}>
      <NavbarStart>{start}</NavbarStart>
      {center ? <NavbarCenter align={align}>{center}</NavbarCenter> : null}
      <NavbarEnd>{end}</NavbarEnd>
      {row ? <NavbarRow>{row}</NavbarRow> : null}
    </Navbar>
  )
}
