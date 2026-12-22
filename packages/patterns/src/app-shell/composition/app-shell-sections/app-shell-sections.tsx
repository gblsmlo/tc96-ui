'use client'

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import type { ShellSection } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellSectionsProps {
  /** Called with the id of the section picked. */
  onSectionChange?: (sectionId: string) => void
  /** Id of the current section; without it no section is marked. */
  sectionId?: string
  /** The sections of the rail. */
  sections: ShellSection[]
}

/**
 * One icon button per section, the current one marked, for an `AppShellSidebarRail`. Picking a section also opens the sidebar.
 */
export function AppShellSections({
  onSectionChange,
  sectionId,
  sections,
}: Readonly<AppShellSectionsProps>): ReactElement {
  const { labels } = useAppShellContext('AppShellSections')
  const { setOpen } = useSidebar()

  return (
    <nav aria-label={labels.sections} className="px-2">
      <SidebarMenu>
        {sections.map((section) => (
          <SidebarMenuItem key={section.id}>
            <SidebarMenuButton
              aria-current={undefined}
              aria-pressed={section.id === sectionId}
              className="px-2"
              isActive={section.id === sectionId}
              onClick={() => {
                onSectionChange?.(section.id)
                setOpen(true)
              }}
              tooltip={{ children: section.title, hidden: false }}
            >
              {section.icon}
              <span>{section.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  )
}
