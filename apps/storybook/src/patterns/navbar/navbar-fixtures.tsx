import { GitBranchIcon, HexagonIcon, TagIcon } from '@phosphor-icons/react'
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
import type { ReactNode } from 'react'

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
    <Navbar {...navbar}>
      <NavbarStart>{start}</NavbarStart>
      {center ? <NavbarCenter align={align}>{center}</NavbarCenter> : null}
      <NavbarEnd>{end}</NavbarEnd>
      {row ? <NavbarRow>{row}</NavbarRow> : null}
    </Navbar>
  )
}
