import type { Icon } from '@phosphor-icons/react'
import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** A group of stages in the funnel. */
export interface SettingsCatalog4Phase {
  /** Marks a closing phase; its stages read "Fecha como ...". */
  closed?: boolean
  /** Identifies the phase in the callbacks. */
  id: string
  /** Text shown for the phase. */
  label: string
}

/** A stage a lead moves through. */
export interface SettingsCatalog4Stage {
  /** Phosphor icon shown in the stage row. */
  icon: Icon
  /** Identifies the stage in the callbacks. */
  id: string
  /** Count of leads currently in the stage. */
  leads: number
  /** Removes the delete action for the stage. */
  locked?: boolean
  /** Name shown for the stage. */
  name: string
  /** Id of the phase that groups the stage. */
  phase: string
  /** Tone class that colours the stage icon. */
  tone: string
}

/** Action ids that `onStageAction` reports. */
export type SettingsCatalog4Action = 'edit' | 'move-up' | 'move-down' | 'delete'

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog4Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  cancel: string
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
  createStage: string
  delete: string
  description: string
  dialogAncestor: string
  dialogTitle: string
  edit: string
  moveDown: string
  moveUp: string
  newStage: string
  phase: string
  stageDescription: (
    leads: number,
    phaseLabel: string,
    closed: boolean,
  ) => string | undefined
  stageName: string
  title: string
}

/** Props of SettingsCatalog4. */
export interface SettingsCatalog4Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog4Labels>
  /** Called with the id of the stage and the action picked in its row menu. */
  onStageAction?: (stageId: string, action: SettingsCatalog4Action) => void
  /**
   * Called with the typed name and the chosen phase id when the new-stage
   * dialog is submitted. Without it the button and the dialog are not rendered.
   */
  onStageCreate?: (name: string, phaseId: string) => void
  /** The phases, in order; each one is a group of its stages. */
  phases: SettingsCatalog4Phase[]
  /** All stages; each is listed under the phase it points to. */
  stages: SettingsCatalog4Stage[]
}
