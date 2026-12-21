export const inputSizeNames = ['sm', 'default', 'lg'] as const
export type InputSize = (typeof inputSizeNames)[number]

export interface InputContractProps {
  size?: InputSize
  disabled?: boolean
  placeholder?: string
  value?: string
  defaultValue?: string
}
