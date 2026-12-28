export const spinnerSizeNames = ['sm', 'default', 'lg'] as const
export type SpinnerSize = (typeof spinnerSizeNames)[number]

export interface SpinnerContractProps {
  size?: SpinnerSize
}
