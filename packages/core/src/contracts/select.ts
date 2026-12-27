export const selectSizeNames = ['sm', 'default', 'lg'] as const
export type SelectSize = (typeof selectSizeNames)[number]

export const selectPartNames = [
  'Select',
  'SelectTrigger',
  'SelectValue',
  'SelectPopup',
  'SelectItem',
] as const
export type SelectPartName = (typeof selectPartNames)[number]

/** The label of each value, which the trigger shows for the selected one. */
export type SelectItems =
  ReadonlyArray<{ label: string; value: string }> | Record<string, string>

export interface SelectTriggerContractProps {
  size?: SelectSize
}
