'use client'

import {
  Navbar,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarSwitcher } from '@tc96/patterns/navbar/composition/navbar-switcher/navbar-switcher'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import type { ReactElement } from 'react'
import { defaultNavbar2Labels } from './labels'
import type { Navbar2Environment, Navbar2Props } from './types'

const toOptions = (options: Navbar2Environment[]) =>
  options.map(({ id, name, tone }) => ({ id, label: name, tone }))

const nameOf = (options: Navbar2Environment[], id: string) =>
  options.find((option) => option.id === id)?.name ?? ''

/**
 * Header bar whose breadcrumb segments are switchers for organization, project
 * and environment. The environment renders as a badge when its option has a
 * `tone`. It assembles the `navbar` pattern; selection is controlled by the
 * consumer.
 */
export function Navbar2({
  environmentId,
  environments,
  labels,
  onEnvironmentChange,
  onOrgChange,
  onProjectChange,
  organizationId,
  organizations,
  projectId,
  projects,
}: Readonly<Navbar2Props>): ReactElement {
  const texts = { ...defaultNavbar2Labels, ...labels }

  return (
    <Navbar>
      <NavbarStart>
        <Breadcrumb aria-label={texts.breadcrumb}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={[
                  {
                    label: texts.organization,
                    options: toOptions(organizations),
                  },
                ]}
                label={texts.organizationTrigger(
                  nameOf(organizations, organizationId),
                )}
                onValueChange={onOrgChange}
                value={organizationId}
              />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={[
                  { label: texts.project, options: toOptions(projects) },
                ]}
                label={texts.projectTrigger(nameOf(projects, projectId))}
                onValueChange={onProjectChange}
                value={projectId}
              />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={[
                  {
                    label: texts.environment,
                    options: toOptions(environments),
                  },
                ]}
                label={texts.environmentTrigger(
                  nameOf(environments, environmentId),
                )}
                onValueChange={onEnvironmentChange}
                value={environmentId}
              />
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </NavbarStart>
    </Navbar>
  )
}
