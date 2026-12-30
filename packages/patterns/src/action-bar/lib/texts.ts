export interface ActionBarTexts {
  clearSelection: string
  /** Accessible name of the bar. */
  label: string
  move: string
  selected: (count: number) => string
}

export const defaultActionBarTexts: ActionBarTexts = {
  clearSelection: 'Clear selection',
  label: 'Actions for the selected items',
  move: 'Move action bar',
  selected: (count) => `${count} selected`,
}
