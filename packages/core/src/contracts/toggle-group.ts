export const toggleGroupVariantNames = ['default', 'outline'] as const
export type ToggleGroupVariant = (typeof toggleGroupVariantNames)[number]

export const toggleGroupSizeNames = ['sm', 'default', 'lg'] as const
export type ToggleGroupSize = (typeof toggleGroupSizeNames)[number]

export const toggleGroupPartNames = ['ToggleGroup', 'ToggleGroupItem'] as const
export type ToggleGroupPartName = (typeof toggleGroupPartNames)[number]

export interface ToggleGroupContractProps {
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
  multiple?: boolean
  size?: ToggleGroupSize
  variant?: ToggleGroupVariant
}
