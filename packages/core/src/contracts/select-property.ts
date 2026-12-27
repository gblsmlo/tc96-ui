export interface SelectPropertyContractProps {
  ariaLabel: string
  disabled?: boolean
  onValueChange?: (value: string | null) => void
  placeholder?: string
  readOnly?: boolean
  value: string | null
}
