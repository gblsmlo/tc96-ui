import type { ArgTypes } from '@storybook/react-vite'

export const gamificationWidgetNames = [
  'level',
  'streak',
  'achievements',
  'quests',
  'hud',
  'footer',
] as const

export type GamificationWidgetName = (typeof gamificationWidgetNames)[number]

export interface GamificationControls {
  action: boolean
  firstDay: boolean
  title: string
  widget: GamificationWidgetName
}

export const gamificationControlArgs: GamificationControls = {
  action: false,
  firstDay: false,
  title: '',
  widget: 'level',
}

export const gamificationControlArgTypes: Partial<
  ArgTypes<GamificationControls>
> = {
  action: {
    control: 'boolean',
  },
  firstDay: {
    control: 'boolean',
  },
  title: {
    control: 'text',
  },
  widget: {
    control: 'select',
    options: gamificationWidgetNames,
  },
}
