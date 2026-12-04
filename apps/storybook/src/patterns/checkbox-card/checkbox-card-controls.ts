export interface CheckboxCardControls {
  defaultChecked: boolean
  description: string
  disabled: boolean
  invalid: boolean
  title: string
}

export const checkboxCardControlArgs: CheckboxCardControls = {
  defaultChecked: false,
  description: 'Describe what checking the box does.',
  disabled: false,
  invalid: false,
  title: 'Label text',
}
