export const fieldPartNames = [
  'Field',
  'FieldLabel',
  'FieldDescription',
  'FieldError',
] as const
export type FieldPartName = (typeof fieldPartNames)[number]

export interface FieldContractProps {
  disabled?: boolean
  invalid?: boolean
}
