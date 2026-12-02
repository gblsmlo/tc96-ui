import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** The kind of a next action; each has a label. */
export type SettingsCatalog6ActionType =
  | 'call'
  | 'email'
  | 'meeting'
  | 'proposal'
  | 'follow-up'

/** An action a lead must take before leaving a stage. */
export interface SettingsCatalog6NextAction {
  /** Identifies the next action in the callbacks. */
  id: string
  /** Whether the action blocks the stage change; drives its switch. */
  required: boolean
  /** Title of the next action. */
  title: string
  /** The kind of the action, shown as its description. */
  type: SettingsCatalog6ActionType
}

/** An open stage with its next actions. */
export interface SettingsCatalog6Stage {
  /** The next actions of the stage. An empty list shows the empty-stage text. */
  actions: SettingsCatalog6NextAction[]
  /** Identifies the stage in the callbacks. */
  id: string
  /** Name shown for the stage. */
  name: string
}

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsCatalog6Labels extends SettingsLoadLabels {
  actionType: (type: SettingsCatalog6ActionType) => string
  actions: (title: string) => string
  blockStageChanges: string
  blockStageChangesDescription: string
  delete: string
  description: string
  edit: string
  emptyDescription: string
  emptyStage: string
  emptyTitle: string
  gatesTitle: string
  leaving: (stage: string) => string
  newAction: string
  required: (title: string) => string
  title: string
}

/** Action ids that `onNextActionAction` reports. */
export type SettingsCatalog6Action = 'edit' | 'delete'

/** Props of SettingsCatalog6. */
export interface SettingsCatalog6Props extends SettingsLoadProps {
  /**
   * Whether leads are blocked from advancing while required actions are open;
   * drives the gate switch.
   */
  blockStageChanges?: boolean
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog6Labels>
  /** Called with the next value when the gate switch is toggled. */
  onBlockStageChangesChange?: (checked: boolean) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /**
   * Called with the id of the next action and the action picked in its row
   * menu.
   */
  onNextActionAction?: (
    actionId: string,
    action: SettingsCatalog6Action,
  ) => void
  /**
   * Called with the action id and the next value when its required switch is
   * toggled.
   */
  onRequiredChange?: (actionId: string, required: boolean) => void
  /** The open stages, in order, each with its next actions. */
  stages: SettingsCatalog6Stage[]
}
