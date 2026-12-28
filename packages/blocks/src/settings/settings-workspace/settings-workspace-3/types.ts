import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** Who shares the app: one person or a family. */
export type SettingsWorkspace3OrganizationKind = 'family' | 'solo'

/**
 * What a workspace is: the home a family shares, or a private one that belongs
 * to one person and that nobody else sees.
 */
export type SettingsWorkspace3Kind = 'home' | 'private'

/**
 * How a home splits its expenses: equally, in proportion to the income of each
 * person, or by parts the house sets by hand.
 */
export type SettingsWorkspace3SplitRule = 'custom' | 'equal' | 'income'

/** The organization the workspaces belong to. */
export interface SettingsWorkspace3Organization {
  /** Whether one person or a family shares the app. */
  kind: SettingsWorkspace3OrganizationKind
  /** Name shown for the organization. */
  name: string
}

/** A person who takes part in a home. */
export interface SettingsWorkspace3Member {
  /** Identifies the person. */
  id: string
  /** Name shown for the person. */
  name: string
}

/** A workspace the person who looks at the screen may see. */
export interface SettingsWorkspace3Workspace {
  /** Identifies the workspace in the callbacks. */
  id: string
  /** Whether it is the home or a private workspace. */
  kind: SettingsWorkspace3Kind
  /**
   * Who takes part in a home, in the order shown. A private workspace belongs
   * to the person who sees it and lists nobody.
   */
  members?: SettingsWorkspace3Member[]
  /** The day the month of the workspace starts, from 1 to 28. */
  monthStartDay: number
  /** Name shown for the workspace. */
  name: string
  /**
   * How a home splits its expenses; a home with none shows
   * `labels.splitNotSet`. A private workspace has no split.
   */
  splitRule?: SettingsWorkspace3SplitRule
}

/** Action ids that `onWorkspaceAction` reports. */
export type SettingsWorkspace3Action =
  'agreement' | 'archive' | 'make-default' | 'members' | 'rename'

/** The texts of the block; every key has an English default. */
export interface SettingsWorkspace3Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  agreement: string
  archive: string
  becomeFamily: string
  changeMembers: string
  /** Accessible name of the button that changes who takes part in a home. */
  changeMembersOf: (name: string) => string
  default: string
  emptyDescription: string
  emptyTitle: string
  homeDescription: string
  homeTitle: string
  makeDefault: string
  members: string
  monthStartDay: string
  /** Accessible name of the select of the day the month of a workspace starts. */
  monthStartDayOf: (name: string) => string
  monthStartDayOption: (day: number) => string
  newWorkspace: string
  organizationDescription: (kind: SettingsWorkspace3OrganizationKind) => string
  organizationKind: (kind: SettingsWorkspace3OrganizationKind) => string
  organizationTitle: string
  privateDescription: string
  /** Who takes part in a private workspace, in words. */
  privateMembers: string
  privateTitle: string
  rename: string
  split: string
  splitNotSet: string
  splitRule: (rule: SettingsWorkspace3SplitRule) => string
}

/** Props of SettingsWorkspace3. */
export interface SettingsWorkspace3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Id of the workspace the app opens first; it carries the default flag. */
  defaultWorkspaceId?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsWorkspace3Labels>
  /** BCP 47 locale used to join the names of who takes part. Defaults to `en-US`. */
  locale?: string
  /**
   * Called when a solo organization asks to become a family. Without it, and
   * in a family, the button is not rendered.
   */
  onBecomeFamily?: () => void
  /**
   * Called when the button that creates a private workspace is clicked.
   * Without it the button is not rendered.
   */
  onCreate?: () => void
  /**
   * Called with the id of the workspace and the day, from 1 to 28, when
   * another day is picked for the start of its month. The select shows
   * `workspace.monthStartDay`, so a refused change leaves it as it was.
   * Without it the day is text.
   */
  onMonthStartDayChange?: (workspaceId: string, day: number) => void
  /**
   * Called with the id of the workspace and what was asked: `rename`,
   * `make-default` and `archive` from its menu, `members` from the button that
   * changes who takes part in a home, and `agreement` from the button that
   * opens how the home splits its expenses. Without it the menu and the
   * buttons are not rendered.
   */
  onWorkspaceAction?: (
    workspaceId: string,
    action: SettingsWorkspace3Action,
  ) => void
  /** The organization the workspaces belong to. */
  organization: SettingsWorkspace3Organization
  /**
   * The workspaces the person may see: the home and their own private ones.
   * The block lists what it receives and never the private workspace of
   * another person, which the consumer never sends.
   */
  workspaces: SettingsWorkspace3Workspace[]
}
