import {
  ChartBarIcon,
  CheckSquareIcon,
  DotsThreeIcon,
  FolderIcon,
  GearIcon,
  HouseIcon,
  PlusIcon,
  UserCircleIcon,
} from '@phosphor-icons/react'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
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
  SidebarSeparator,
  SidebarTrigger,
} from '@tc96/primitives/sidebar'
import type { ComponentProps, MouseEvent, ReactElement } from 'react'
import { fn } from 'storybook/test'

export type SidebarArrangement =
  | 'default'
  | 'nested'
  | 'stacked'
  | 'search'
  | 'loading'

export interface ComposedSidebarProps extends ComponentProps<typeof Sidebar> {
  arrangement?: SidebarArrangement
  defaultOpen?: boolean
  disabledItem?: boolean
  itemSize?: ComponentProps<typeof SidebarMenuButton>['size']
  itemVariant?: ComponentProps<typeof SidebarMenuButton>['variant']
  linkItems?: boolean
  onItemClick?: (event: MouseEvent<HTMLElement>) => void
  onOpenChange?: (open: boolean) => void
  open?: boolean
  showActionOnHover?: boolean
  subItemSize?: ComponentProps<typeof SidebarMenuSubButton>['size']
}

const groupLabelId = 'sidebar-workspace-label'

const preventNavigation = (event: MouseEvent<HTMLAnchorElement>) =>
  event.preventDefault()

export const ComposedSidebar = ({
  arrangement = 'default',
  defaultOpen,
  disabledItem = false,
  itemSize,
  itemVariant,
  linkItems = false,
  onItemClick,
  onOpenChange,
  open,
  showActionOnHover = false,
  subItemSize,
  ...sidebarProps
}: ComposedSidebarProps): ReactElement => {
  const buttonProps = {
    onClick: (event: MouseEvent<HTMLElement>) => {
      event.preventDefault()
      onItemClick?.(event)
    },
    render: linkItems ? renderAnchor('/overview') : undefined,
    size: itemSize,
    variant: itemVariant,
  }

  const workspaceItems = (
    <>
      <SidebarMenuItem>
        <SidebarMenuButton isActive tooltip="Overview" {...buttonProps}>
          <HouseIcon aria-hidden="true" />
          <span>Overview</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Projects" {...buttonProps}>
          <FolderIcon aria-hidden="true" />
          <span>Projects</span>
        </SidebarMenuButton>
        <SidebarMenuBadge>12</SidebarMenuBadge>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          disabled={disabledItem}
          tooltip="Tasks"
          {...buttonProps}
        >
          <CheckSquareIcon aria-hidden="true" />
          <span>Tasks</span>
        </SidebarMenuButton>
        <SidebarMenuAction
          aria-label="Task options"
          showOnHover={showActionOnHover}
        >
          <DotsThreeIcon aria-hidden="true" />
        </SidebarMenuAction>
      </SidebarMenuItem>
    </>
  )

  const nestedItems = (
    <>
      <SidebarMenuItem>
        <SidebarMenuButton isActive tooltip="Overview" {...buttonProps}>
          <HouseIcon aria-hidden="true" />
          <span>Overview</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Reports" {...buttonProps}>
          <ChartBarIcon aria-hidden="true" />
          <span>Reports</span>
        </SidebarMenuButton>
        <SidebarMenuSub>
          {['Weekly', 'Monthly'].map((label) => (
            <SidebarMenuSubItem key={label}>
              <SidebarMenuSubButton
                href={`#${label.toLowerCase()}`}
                isActive={label === 'Weekly'}
                onClick={preventNavigation}
                size={subItemSize}
              >
                <span>{label}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </SidebarMenuItem>
    </>
  )

  const loadingItems = [0, 1, 2, 3].map((index) => (
    <SidebarMenuItem key={index}>
      <SidebarMenuSkeleton showIcon />
    </SidebarMenuItem>
  ))

  const menuItems =
    arrangement === 'nested'
      ? nestedItems
      : arrangement === 'loading'
        ? loadingItems
        : workspaceItems

  return (
    <SidebarProvider
      className="h-svh"
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      open={open}
    >
      <Sidebar {...sidebarProps}>
        <SidebarHeader>
          {arrangement === 'search' ? (
            <>
              <label
                className="px-2 font-medium text-xs"
                htmlFor="sidebar-search"
              >
                Search pages
              </label>
              <SidebarInput id="sidebar-search" type="search" />
            </>
          ) : (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Acme workspace">
                  <HouseIcon aria-hidden="true" />
                  <span>Acme workspace</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel id={groupLabelId}>Workspace</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add project">
              <PlusIcon aria-hidden="true" />
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu
                aria-busy={arrangement === 'loading' || undefined}
                aria-labelledby={groupLabelId}
              >
                {menuItems}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          {arrangement === 'stacked' ? (
            <>
              <SidebarSeparator />
              <SidebarGroup>
                <SidebarGroupLabel id="sidebar-settings-label">
                  Settings
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu aria-labelledby="sidebar-settings-label">
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Preferences" {...buttonProps}>
                        <GearIcon aria-hidden="true" />
                        <span>Preferences</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </>
          ) : null}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Account">
                <UserCircleIcon aria-hidden="true" />
                <span>Account</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <h1 className="font-medium text-sm">Overview</h1>
        </header>
        <div className="p-4 text-muted-foreground text-sm">
          The page content sits beside the sidebar.
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export const desktop = { viewport: { isRotated: false, value: 'desktop' } }

export const onItemClick = fn()

export const renderSidebar = (props: ComponentProps<typeof Sidebar>) => (
  <ComposedSidebar {...props} onItemClick={onItemClick} />
)

export const renderDisabledItem = (props: ComponentProps<typeof Sidebar>) => (
  <ComposedSidebar {...props} disabledItem onItemClick={onItemClick} />
)

export const collapsedToIconsArgs = { collapsible: 'icon' } as const

export const renderCollapsed = (props: ComponentProps<typeof Sidebar>) => (
  <ComposedSidebar {...props} defaultOpen={false} />
)
