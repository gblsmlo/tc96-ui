'use client'

import { ArrowLeftIcon } from '@phosphor-icons/react'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import type { ShellSettings } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellBackButtonProps {
  /** The settings level, which carries either `backHref` or `onBack`. */
  settings: ShellSettings
}

/**
 * The settings back action: a link through `renderLink` or a button, depending on the `settings` shape.
 */
export function AppShellBackButton({
  settings,
}: Readonly<AppShellBackButtonProps>): ReactElement {
  const { labels, renderLink } = useAppShellContext('AppShellBackButton')

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={settings.onBack}
          render={settings.backHref ? renderLink(settings.backHref) : undefined}
          tooltip={labels.backToApp}
          type={settings.backHref ? undefined : 'button'}
        >
          <ArrowLeftIcon aria-hidden="true" />
          <span>{labels.backToApp}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
