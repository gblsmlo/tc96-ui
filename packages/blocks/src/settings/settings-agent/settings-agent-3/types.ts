import type {
  SettingsLoadLabels,
  SettingsLoadProps,
  SettingsOption,
} from '../../shared/types'

/** Who finds the agent: only the people and teams listed, or the whole workspace. */
export type SettingsAgent3Visibility = 'private' | 'workspace'

/** A choice of the role select. */
export type SettingsAgent3Role = SettingsOption

/** A person or a team with access to the agent. */
export interface SettingsAgent3Grant {
  /** Text under the name, such as the e-mail or how many people the team has. */
  description?: string
  /** Identifies the person or the team in the callbacks. */
  id: string
  /** Initials shown in the avatar of a person; a team shows an icon. */
  initials?: string
  /** Whether a person or a team has the access. */
  kind: 'person' | 'team'
  /** Name of the person or the team. */
  name: string
  /** Value of the role; the owner role has no select and no menu. */
  role: string
}

/** Action ids that `onGrantAction` reports. */
export type SettingsAgent3GrantAction = 'remove'

/** The texts of the block; every key has an English default. */
export interface SettingsAgent3Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  add: string
  description: string
  grantRole: (name: string) => string
  grantsDescription: string
  grantsEmptyDescription: string
  grantsEmptyTitle: string
  grantsTitle: string
  owner: string
  private: string
  privateDescription: string
  remove: string
  title: string
  visibility: string
  workspace: string
  workspaceDescription: string
}

/** Props of SettingsAgent3. */
export interface SettingsAgent3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /**
   * The people and teams with access, in order. An empty list shows the empty
   * state.
   */
  grants: SettingsAgent3Grant[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent3Labels>
  /**
   * Called when the add button is clicked. Without it the button is not
   * rendered.
   */
  onAdd?: () => void
  /**
   * Called with the id of the person or team and the action picked in its row
   * menu. Without it the menu is not rendered.
   */
  onGrantAction?: (grantId: string, action: SettingsAgent3GrantAction) => void
  /**
   * Called with the id of the person or team and the role value when another
   * role is picked. Without it the role is text.
   */
  onRoleChange?: (grantId: string, role: string) => void
  /**
   * Called when another visibility is picked. Without it the visibility is
   * text.
   */
  onVisibilityChange?: (visibility: SettingsAgent3Visibility) => void
  /** Value of the role that cannot be changed or removed. */
  ownerRole?: string
  /** The choices of each role select. */
  roles: SettingsAgent3Role[]
  /** Who finds the agent. */
  visibility: SettingsAgent3Visibility
}
