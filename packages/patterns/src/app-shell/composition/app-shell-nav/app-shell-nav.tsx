'use client'

import { CaretRightIcon, DotsThreeIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@tc96/primitives/sidebar'
import { type ReactElement, useId, useState } from 'react'
import type {
  ShellLabels,
  ShellNavGroup,
  ShellNavItem,
  ShellRenderLink,
} from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

interface ShellNavItemProps {
  item: ShellNavItem
  labels: ShellLabels
  renderLink: ShellRenderLink
}

function ShellNavLeaf({
  item,
  labels,
  renderLink,
}: Readonly<ShellNavItemProps>): ReactElement {
  const hasActions = Boolean(item.actions?.length)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        aria-current={item.active ? 'page' : undefined}
        isActive={item.active}
        render={item.href ? renderLink(item.href) : undefined}
        tooltip={item.title}
      >
        {item.icon}
        <span>{item.title}</span>
      </SidebarMenuButton>
      {hasActions ? (
        <Menu>
          <MenuTrigger
            render={
              <SidebarMenuAction
                aria-label={labels.itemActions(item.title)}
                showOnHover
              />
            }
          >
            <DotsThreeIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="start" side="right">
            {item.actions?.map((action) => (
              <MenuItem
                key={action.label}
                onClick={action.onSelect}
                variant={action.variant}
              >
                {action.icon}
                {action.label}
              </MenuItem>
            ))}
          </MenuPopup>
        </Menu>
      ) : null}
      {!hasActions && item.badge !== undefined ? (
        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
      ) : null}
    </SidebarMenuItem>
  )
}

function ShellNavBranch({
  item,
  renderLink,
}: Readonly<ShellNavItemProps>): ReactElement {
  const containsActive = Boolean(
    item.active || item.items?.some((sub) => sub.active),
  )
  const [open, setOpen] = useState(containsActive)
  const [wasActive, setWasActive] = useState(containsActive)
  if (containsActive !== wasActive) {
    setWasActive(containsActive)
    if (containsActive) setOpen(true)
  }

  return (
    <SidebarMenuItem>
      <Collapsible onOpenChange={setOpen} open={open}>
        <CollapsibleTrigger
          render={
            <SidebarMenuButton
              aria-current={undefined}
              isActive={item.active}
              tooltip={item.title}
            />
          }
        >
          {item.icon}
          <span>{item.title}</span>
          <CaretRightIcon
            aria-hidden="true"
            className="ms-auto transition-transform in-data-panel-open:rotate-90"
          />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <SidebarMenuSub>
            {item.items?.map((sub) => (
              <SidebarMenuSubItem key={sub.href}>
                <SidebarMenuSubButton
                  aria-current={sub.active ? 'page' : undefined}
                  isActive={sub.active}
                  render={renderLink(sub.href)}
                >
                  <span className="truncate">{sub.title}</span>
                  {sub.badge !== undefined ? (
                    <SidebarMenuBadge className="static ms-auto text-current">
                      {sub.badge}
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsiblePanel>
      </Collapsible>
    </SidebarMenuItem>
  )
}

interface ShellNavSectionProps {
  group: ShellNavGroup
  labels: ShellLabels
  renderLink: ShellRenderLink
}

function ShellNavSection({
  group,
  labels,
  renderLink,
}: Readonly<ShellNavSectionProps>): ReactElement {
  const labelId = useId()

  return (
    <SidebarGroup>
      {group.label ? (
        <SidebarGroupLabel id={labelId}>{group.label}</SidebarGroupLabel>
      ) : null}
      <SidebarMenu aria-labelledby={group.label ? labelId : undefined}>
        {group.items.map((item) =>
          item.items?.length ? (
            <ShellNavBranch
              item={item}
              key={item.title}
              labels={labels}
              renderLink={renderLink}
            />
          ) : (
            <ShellNavLeaf
              item={item}
              key={item.title}
              labels={labels}
              renderLink={renderLink}
            />
          ),
        )}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export interface AppShellNavProps {
  /** The navigation groups to render. */
  groups: ShellNavGroup[]
  /** Accessible name of the `nav`; defaults to the label of its `level`. */
  label?: string
  /** `settings` names the `nav` as the settings navigation. Defaults to `app`. */
  level?: 'app' | 'settings'
}

/**
 * The navigation groups of the sidebar, with collapsible sub-lists, badges and per-item action menus.
 */
export function AppShellNav({
  groups,
  label,
  level = 'app',
}: Readonly<AppShellNavProps>): ReactElement {
  const { labels, renderLink } = useAppShellContext('AppShellNav')
  const levelLabel =
    level === 'settings' ? labels.settingsNavigation : labels.navigation

  return (
    <nav aria-label={label ?? levelLabel}>
      {groups.map((group, index) => (
        <ShellNavSection
          group={group}
          key={group.label ?? index}
          labels={labels}
          renderLink={renderLink}
        />
      ))}
    </nav>
  )
}
