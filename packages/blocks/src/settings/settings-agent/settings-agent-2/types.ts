import type {
  SettingsLoadLabels,
  SettingsLoadProps,
  SettingsOption,
} from '../../shared/types'

/** A choice of the runtime or the model select. */
export type SettingsAgent2Option = SettingsOption

/** What the save refused, by field; each text takes the place of the description. */
export interface SettingsAgent2Errors {
  concurrency?: string
  model?: string
  runtime?: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsAgent2Labels extends SettingsLoadLabels {
  concurrency: string
  concurrencyDescription: string
  concurrencyInvalid: (max?: number) => string
  concurrencyUnit: string
  description: string
  model: string
  modelDescription: string
  modelPlaceholder: string
  runtime: string
  runtimeDescription: string
  runtimePlaceholder: string
  title: string
}

/** Props of SettingsAgent2. */
export interface SettingsAgent2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** How many tasks the agent runs at the same time. */
  concurrency: number
  /** What the save refused, by field. */
  errors?: SettingsAgent2Errors
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent2Labels>
  /** The most tasks the chosen runtime accepts; a larger number is refused. */
  maxConcurrency?: number
  /** Value of the chosen model; `null` shows the placeholder. */
  model: string | null
  /**
   * The models the chosen runtime offers. The select is disabled while the list
   * is empty.
   */
  models: SettingsAgent2Option[]
  /**
   * Called with a whole number from 1 to `maxConcurrency` when the field loses
   * focus, or on Enter, with another value. Any other text is refused in the
   * block. Without it the field is disabled.
   */
  onConcurrencyChange?: (concurrency: number) => void
  /**
   * Called with the value of the model when another one is picked. Without it
   * the select is disabled.
   */
  onModelChange?: (model: string) => void
  /**
   * Called with the value of the runtime when another one is picked; the
   * consumer then passes the models of that runtime. Without it the select is
   * disabled.
   */
  onRuntimeChange?: (runtime: string) => void
  /** Value of the chosen runtime; `null` shows the placeholder. */
  runtime: string | null
  /** The runtimes the agent can execute on. */
  runtimes: SettingsAgent2Option[]
}
