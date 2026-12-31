export { actionBar as defaultActionBarTexts } from '@tc96/locales/en/patterns/action-bar'
export interface ActionBarTexts {
  clearSelection: string
  /** Accessible name of the bar. */
  label: string
  move: string
  selected: (count: number) => string
}
