import type { NavbarTone } from '../shared/types'

export interface Navbar2Option {
  id: string
  name: string
}

export interface Navbar2Environment extends Navbar2Option {
  tone?: NavbarTone
}

/**
 * User-visible and screen-reader strings of Navbar2; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar2Labels {
  breadcrumb: string
  environment: string
  environmentTrigger: (name: string) => string
  organization: string
  organizationTrigger: (name: string) => string
  project: string
  projectTrigger: (name: string) => string
}

export interface Navbar2Props {
  /** Extra classes merged onto the root element. */
  className?: string
  /** Id of the selected environment. */
  environmentId: string
  /**
   * Environments to choose from; an option with a `tone` renders as a badge.
   */
  environments: Navbar2Environment[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar2Labels>
  /** Called with the id of the environment the user picks. */
  onEnvironmentChange: (environmentId: string) => void
  /** Called with the id of the organization the user picks. */
  onOrgChange: (organizationId: string) => void
  /** Called with the id of the project the user picks. */
  onProjectChange: (projectId: string) => void
  /** Id of the selected organization. */
  organizationId: string
  /** Organizations to choose from. */
  organizations: Navbar2Option[]
  /** Id of the selected project. */
  projectId: string
  /** Projects to choose from. */
  projects: Navbar2Option[]
}
