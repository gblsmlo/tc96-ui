'use client'

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import { ProgressRing } from '../../../widgets/shared/progress-ring'
import type { ShellProject } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellProjectsProps {
  /** The projects to list. */
  projects: ShellProject[]
}

/**
 * A list of projects with their progress, as links of the sidebar.
 */
export function AppShellProjects({
  projects,
}: Readonly<AppShellProjectsProps>): ReactElement {
  const { labels, renderLink } = useAppShellContext('AppShellProjects')

  return (
    <nav aria-label={labels.projects}>
      <SidebarGroup>
        <SidebarGroupLabel>{labels.projects}</SidebarGroupLabel>
        <SidebarMenu>
          {projects.map((project) => (
            <SidebarMenuItem key={project.href}>
              <SidebarMenuButton
                aria-current={project.active ? 'page' : undefined}
                isActive={project.active}
                render={renderLink(project.href)}
                tooltip={project.title}
              >
                <ProgressRing
                  className="size-4"
                  ratio={project.progress}
                  strokeWidth={16}
                />
                <span>{project.title}</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>
                {Math.round(Math.min(Math.max(project.progress, 0), 1) * 100)}%
              </SidebarMenuBadge>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </nav>
  )
}
