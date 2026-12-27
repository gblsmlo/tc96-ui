export const wizardPartNames = [
  'Wizard',
  'WizardFooter',
  'WizardPrevious',
  'WizardNext',
] as const
export type WizardPartName = (typeof wizardPartNames)[number]

export interface WizardContractProps {
  label: string
  onValueChange: (value: string) => void
  value: string
}
