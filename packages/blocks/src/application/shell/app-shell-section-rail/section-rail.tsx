'use client'

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@tc96/primitives/sidebar'
import type { ReactElement, ReactNode } from 'react'
import type { ShellNavGroup } from '../shared/types'

export interface ShellSection {
  icon: ReactNode
  id: string
  navigation: ShellNavGroup[]
  title: string
}

export interface SectionRailProps {
  /** Accessible name of the rail. */
  label: string
  /** Called with the id of the section picked. */
  onSectionChange?: (sectionId: string) => void
  /** Id of the current section. */
  sectionId: string
  /** The sections of the rail. */
  sections: ShellSection[]
}

/**
 * The icon rail of `AppShellSectionRail`: one button per section, the current one marked.
 */
export function SectionRail({
  label,
  onSectionChange,
  sectionId,
  sections,
}: Readonly<SectionRailProps>): ReactElement {
  const { setOpen } = useSidebar()

  return (
    <nav aria-label={label}>
      <SidebarMenu>
        {sections.map((section) => (
          <SidebarMenuItem key={section.id}>
            <SidebarMenuButton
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
