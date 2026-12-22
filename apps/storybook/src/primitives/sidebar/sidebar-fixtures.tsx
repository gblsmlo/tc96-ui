import {
  ChartBarIcon,
  DotsThreeIcon,
  HouseIcon,
  PlusIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@tc96/primitives/sidebar'
import type { ComponentProps, ReactNode } from 'react'

const items = [
  { icon: HouseIcon, label: 'Home' },
  { icon: ChartBarIcon, label: 'Reports' },
  { icon: UsersIcon, label: 'Team' },
]

export const manyLabels = Array.from(
  { length: 30 },
  (_, index) => `Project ${index + 1}`,
)

type ProjectGroupProps = {
  labels?: string[]
  buttonSize?: ComponentProps<typeof SidebarMenuButton>['size']
  buttonVariant?: ComponentProps<typeof SidebarMenuButton>['variant']
  activeButton?: boolean
  disabledButton?: boolean
  badge?: boolean
  action?: boolean
  actionOnHover?: boolean
  groupAction?: boolean
  submenu?: boolean
  subSize?: ComponentProps<typeof SidebarMenuSubButton>['size']
  activeSubButton?: boolean
}

export const ProjectGroup = ({
  labels,
  buttonSize,
  buttonVariant,
  activeButton,
  disabledButton,
  badge,
  action,
  actionOnHover,
  groupAction,
  submenu,
  subSize,
  activeSubButton,
}: ProjectGroupProps) => (
  <SidebarGroup>
    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
    {groupAction && (
      <SidebarGroupAction aria-label="Add project">
        <PlusIcon aria-hidden="true" />
      </SidebarGroupAction>
    )}
    <SidebarGroupContent>
      <SidebarMenu>
        {(labels
          ? labels.map((label) => ({ icon: HouseIcon, label }))
          : items
        ).map(({ icon: Icon, label }, index) => (
          <SidebarMenuItem key={label}>
            <SidebarMenuButton
              disabled={disabledButton && index === 0}
              isActive={activeButton && index === 0}
              size={buttonSize}
              tooltip={`Open ${label}`}
              variant={buttonVariant}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </SidebarMenuButton>
            {index === 0 && badge && <SidebarMenuBadge>12</SidebarMenuBadge>}
            {index === 1 && action && (
              <SidebarMenuAction
                aria-label={`More options for ${label}`}
                showOnHover={actionOnHover}
              >
                <DotsThreeIcon aria-hidden="true" />
              </SidebarMenuAction>
            )}
            {index === 2 && submenu && (
              <SidebarMenuSub>
                {['Members', 'Roles'].map((sub, subIndex) => (
                  <SidebarMenuSubItem key={sub}>
                    <SidebarMenuSubButton
                      href={`#${sub.toLowerCase()}`}
                      isActive={activeSubButton && subIndex === 0}
                      size={subSize}
                    >
                      <span>{sub}</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            )}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
)

export const LoadingGroup = ({ showIcon }: { showIcon?: boolean }) => (
  <SidebarGroup>
    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
    <SidebarGroupContent>
      <SidebarMenu>
        {items.map(({ label }) => (
          <SidebarMenuItem key={label}>
            <SidebarMenuSkeleton showIcon={showIcon} />
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
)

export type ComposedSidebarArgs = {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  rail?: boolean
}

type ComposedSidebarProps = ComponentProps<typeof Sidebar> &
  ComposedSidebarArgs & {
    align?: ComponentProps<typeof SidebarContent>['align']
    body?: ReactNode
    headerExtra?: ReactNode
    withoutHeader?: boolean
    withoutFooter?: boolean
  }

export const ComposedSidebar = ({
  defaultOpen,
  open,
  onOpenChange,
  align,
  body = <ProjectGroup />,
  headerExtra,
  withoutHeader,
  withoutFooter,
  rail,
  ...props
}: ComposedSidebarProps) => {
  const panel = (
    <Sidebar {...props}>
      {!withoutHeader && (
        <SidebarHeader>
          <p className="truncate px-2 font-medium text-sm">Acme</p>
          {headerExtra}
        </SidebarHeader>
      )}
      <SidebarContent align={align}>{body}</SidebarContent>
      {!withoutFooter && (
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <UserIcon aria-hidden="true" />
                <span>Account</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      )}
      {rail && <SidebarRail />}
    </Sidebar>
  )

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      labels={{ sidebar: 'Main navigation', toggle: 'Toggle navigation' }}
      onOpenChange={onOpenChange}
      open={open}
    >
      {props.side !== 'right' && panel}
      <SidebarInset>
        <header className="flex items-center gap-2 p-2">
          {props.collapsible !== 'none' && <SidebarTrigger />}
          <h1 className="font-medium text-sm">Projects</h1>
        </header>
      </SidebarInset>
      {props.side === 'right' && panel}
    </SidebarProvider>
  )
}
