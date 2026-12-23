import {
  ChartBarIcon,
  HouseIcon,
  LifebuoyIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  AppShell,
  AppShellBackButton,
  AppShellMain,
  AppShellMainBody,
  type AppShellMainBodyProps,
  AppShellMainFooter,
  AppShellMainHeader,
  AppShellNav,
  AppShellNotifications,
  type AppShellNotificationsProps,
  AppShellProjects,
  type AppShellProps,
  AppShellSearch,
  type AppShellSearchProps,
  AppShellSections,
  type AppShellSectionsProps,
  AppShellSidebar,
  AppShellSidebarContent,
  type AppShellSidebarContentProps,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarPanel,
  type AppShellSidebarProps,
  AppShellSidebarRail,
  AppShellSidebarTitle,
  AppShellUsage,
  AppShellUserMenu,
  type AppShellUserMenuProps,
  AppShellWorkspaceSwitcher,
  type AppShellWorkspaceSwitcherProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
  type ShellNotification,
  type ShellProject,
  type ShellSection,
  type ShellSettings,
  type ShellUsage,
  type ShellUser,
  type ShellWorkspace,
} from '@tc96/patterns'
import type { ReactNode } from 'react'
import { appShellPtBr } from '../../vocabulary/pt-br/patterns/app-shell.ts'

export const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#painel',
        icon: <HouseIcon aria-hidden="true" />,
        title: 'Painel',
      },
      {
        href: '#relatorios',
        icon: <ChartBarIcon aria-hidden="true" />,
        title: 'Relatórios',
      },
      {
        icon: <UsersIcon aria-hidden="true" />,
        items: [
          { href: '#pessoas', title: 'Pessoas' },
          { href: '#empresas', title: 'Empresas' },
        ],
        title: 'Contatos',
      },
    ],
    label: 'Plataforma',
  },
]

/** The same navigation, on a page inside the "Contatos" branch. */
export const navigationOnPeople: ShellNavGroup[] = navigation.map((group) => ({
  ...group,
  items: group.items.map((item) => ({
    ...item,
    active: false,
    items: item.items?.map((sub) => ({
      ...sub,
      active: sub.href === '#pessoas',
    })),
  })),
}))

export const helpNavigation: ShellNavGroup[] = [
  {
    items: [
      {
        href: '#ajuda',
        icon: <LifebuoyIcon aria-hidden="true" />,
        title: 'Central de ajuda',
      },
    ],
  },
]

export const longNavigation: ShellNavGroup[] = [
  {
    items: Array.from({ length: 60 }, (_, index) => ({
      href: `#pagina-${index + 1}`,
      icon: <ChartBarIcon aria-hidden="true" />,
      title: `Página ${index + 1}`,
    })),
  },
]

export const settings: ShellSettings = {
  backHref: '#painel',
  navigation: [
    {
      items: [
        {
          active: true,
          href: '#perfil',
          icon: <UsersIcon aria-hidden="true" />,
          title: 'Perfil',
        },
      ],
      label: 'Conta',
    },
  ],
}

export const sections: ShellSection[] = [
  {
    icon: <HouseIcon aria-hidden="true" />,
    id: 'home',
    navigation,
    title: 'Início',
  },
  {
    icon: <LifebuoyIcon aria-hidden="true" />,
    id: 'support',
    navigation: helpNavigation,
    title: 'Suporte',
  },
]

export const user: ShellUser = { email: 'ana@example.com', name: 'Ana Lima' }

export const workspaces: ShellWorkspace[] = [
  { description: 'Plano anual', id: 'north', name: 'Equipe Norte' },
  { description: 'Plano mensal', id: 'south', name: 'Equipe Sul' },
]

export const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#plataforma', label: 'Plataforma' },
  { label: 'Painel' },
]

export const notifications: ShellNotification[] = [
  {
    description: 'O relatório mensal está pronto.',
    id: 'report',
    time: 'há 5 min',
    title: 'Relatório gerado',
    unread: true,
  },
  { id: 'invite', time: 'ontem', title: 'Convite aceito' },
]

export const projects: ShellProject[] = [
  { href: '#site', progress: 0.6, title: 'Novo site' },
  { href: '#app', progress: 0.25, title: 'Aplicativo' },
]

export const usage: ShellUsage = {
  description: 'O plano renova em 12 dias.',
  label: 'Armazenamento',
  max: 100,
  value: 72,
  valueLabel: '72 de 100 GB',
}

export interface ComposedShellProps
  extends
    Omit<AppShellProps, 'children' | 'layout'>,
    Pick<AppShellSidebarProps, 'edgeToggle'>,
    Pick<AppShellSidebarContentProps, 'align'>,
    Pick<AppShellSearchProps, 'onNavigate'>,
    Pick<AppShellUserMenuProps, 'onSignOut' | 'onThemeChange' | 'theme'>,
    Pick<AppShellWorkspaceSwitcherProps, 'onWorkspaceChange'>,
    Pick<AppShellNotificationsProps, 'onMarkAllRead' | 'onNotificationSelect'>,
    Pick<AppShellMainBodyProps, 'padded' | 'scrollArea'> {
  body?: ReactNode
  breadcrumbs?: ShellBreadcrumbItem[]
  footer?: ReactNode
  navigation?: ShellNavGroup[]
  notifications?: ShellNotification[]
  projects?: ShellProject[]
  searchPlacement?: AppShellSearchProps['placement']
  secondaryNavigation?: ShellNavGroup[]
  settings?: ShellSettings
  sidebarVariant?: AppShellSidebarProps['variant']
  usage?: ShellUsage
  workspaces?: ShellWorkspace[]
}

/** The shell of `Default`, with one arg for each slot or option a story changes. */
export function ComposedShell({
  align,
  body = <p>Conteúdo da página</p>,
  breadcrumbs: breadcrumbItems = breadcrumbs,
  edgeToggle,
  footer,
  navigation: groups = navigation,
  notifications: notificationItems,
  onMarkAllRead,
  onNavigate,
  onNotificationSelect,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  padded,
  projects: projectItems,
  scrollArea,
  searchPlacement,
  secondaryNavigation,
  settings: settingsLevel,
  sidebarVariant,
  theme,
  usage: usageCard,
  workspaces: workspaceItems = workspaces,
  ...shell
}: Readonly<ComposedShellProps>) {
  const search = (
    <AppShellSearch
      groups={groups}
      onNavigate={onNavigate}
      placement={searchPlacement}
    />
  )

  return (
    <AppShell {...appShellPtBr} {...shell}>
      <AppShellSidebar edgeToggle={edgeToggle} variant={sidebarVariant}>
        <AppShellSidebarHeader>
          {settingsLevel ? (
            <AppShellBackButton settings={settingsLevel} />
          ) : (
            <>
              <AppShellWorkspaceSwitcher
                onWorkspaceChange={onWorkspaceChange}
                workspaceId="north"
                workspaces={workspaceItems}
              />
              {searchPlacement === 'header' ? null : search}
            </>
          )}
        </AppShellSidebarHeader>
        <AppShellSidebarContent align={align}>
          {settingsLevel ? (
            <AppShellNav groups={settingsLevel.navigation} level="settings" />
          ) : (
            <AppShellNav groups={groups} />
          )}
          {projectItems ? <AppShellProjects projects={projectItems} /> : null}
          {secondaryNavigation ? (
            <AppShellNav groups={secondaryNavigation} label="Ajuda" />
          ) : null}
        </AppShellSidebarContent>
        {settingsLevel ? null : (
          <AppShellSidebarFooter>
            {usageCard ? <AppShellUsage usage={usageCard} /> : null}
            <AppShellUserMenu
              onSignOut={onSignOut}
              onThemeChange={onThemeChange}
              theme={theme}
              user={user}
            />
          </AppShellSidebarFooter>
        )}
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbItems}>
          {searchPlacement === 'header' ? search : null}
          {notificationItems ? (
            <AppShellNotifications
              notifications={notificationItems}
              onMarkAllRead={onMarkAllRead}
              onNotificationSelect={onNotificationSelect}
            />
          ) : null}
        </AppShellMainHeader>
        <AppShellMainBody padded={padded} scrollArea={scrollArea}>
          {body}
        </AppShellMainBody>
        {footer ? <AppShellMainFooter>{footer}</AppShellMainFooter> : null}
      </AppShellMain>
    </AppShell>
  )
}

export type RailShellProps = Pick<
  AppShellProps,
  'defaultOpen' | 'onOpenChange'
> &
  Pick<AppShellSectionsProps, 'onSectionChange'> & {
    groups?: ShellNavGroup[]
  }

/** The shell with an icon column of sections beside the navigation of the current one. */
export function RailShell({
  groups = navigation,
  onSectionChange,
  ...shell
}: Readonly<RailShellProps>) {
  return (
    <AppShell {...appShellPtBr} {...shell} layout="rail">
      <AppShellSidebar>
        <AppShellSidebarRail>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              compact
              workspaceId="north"
              workspaces={workspaces}
            />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellSections
              onSectionChange={onSectionChange}
              sectionId="home"
              sections={sections}
            />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu compact user={user} />
          </AppShellSidebarFooter>
        </AppShellSidebarRail>
        <AppShellSidebarPanel>
          <AppShellSidebarHeader height="bar">
            <AppShellSidebarTitle>Início</AppShellSidebarTitle>
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={groups} label="Início" />
          </AppShellSidebarContent>
        </AppShellSidebarPanel>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbs} />
        <AppShellMainBody>
          <p>Conteúdo da página</p>
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

export function LongPage() {
  return (
    <>
      {Array.from({ length: 60 }, (_, index) => (
        <p key={`paragraph-${index + 1}`}>Parágrafo {index + 1}</p>
      ))}
    </>
  )
}
