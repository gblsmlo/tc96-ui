import {
  EnvelopeSimpleIcon,
  PhoneIcon,
  RadioButtonIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type { PropertyOption, SelectPropertyGroup } from '@tc96/patterns'

export const activityOptions: PropertyOption[] = [
  { icon: UsersIcon, label: 'Reunião', tone: 'info', value: 'meeting' },
  { icon: PhoneIcon, label: 'Ligação', tone: 'success', value: 'call' },
  {
    icon: EnvelopeSimpleIcon,
    label: 'E-mail',
    tone: 'neutral',
    value: 'email',
  },
  { icon: RadioButtonIcon, label: 'Outro', tone: 'neutral', value: 'other' },
]

export const withoutIcons = (
  options: readonly PropertyOption[],
): PropertyOption[] => options.map(({ label, value }) => ({ label, value }))

export const groupActivities = (
  options: readonly PropertyOption[],
): SelectPropertyGroup[] => {
  const pick = (...values: string[]) =>
    options.filter((option) => values.includes(option.value))

  return [
    { label: 'Presencial', options: pick('meeting') },
    { label: 'Remoto', options: pick('call', 'email') },
    { label: 'Outros', options: pick('other') },
  ]
}
