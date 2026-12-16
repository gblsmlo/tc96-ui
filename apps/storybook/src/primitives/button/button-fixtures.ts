import { fn } from 'storybook/test'

export const buttonArgs = { children: 'Save', onClick: fn() }

export const disabledArgs = { disabled: true }

export const loadingArgs = { loading: true }

export const variants = [
  'default',
  'secondary',
  'outline',
  'destructive',
  'destructive-outline',
  'ghost',
  'link',
] as const
