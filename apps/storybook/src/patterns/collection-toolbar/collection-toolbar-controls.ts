import type { ArgTypes } from '@storybook/react-vite'
import {
  type CenterContent,
  centerContents,
  type LeftContent,
  leftContents,
  type RightContent,
  rightContents,
  type ToolbarModeName,
  toolbarModeNames,
} from './collection-toolbar-variants.ts'

export interface CollectionToolbarControls {
  ariaLabel: string
  center: CenterContent
  description: string
  left: LeftContent
  right: RightContent
  mode: ToolbarModeName
  title: string
}

export const collectionToolbarControlArgs: CollectionToolbarControls = {
  ariaLabel: 'Controles da coleção',
  center: 'none',
  description: 'Acompanhe e organize o trabalho da equipe.',
  left: 'switcher',
  mode: 'plain',
  right: 'settings-and-action',
  title: 'Tarefas',
}

const whenHeading = { arg: 'left', eq: 'heading' } as const

export const collectionToolbarControlArgTypes: Partial<
  ArgTypes<CollectionToolbarControls>
> = {
  ariaLabel: { control: 'text' },
  center: { control: 'inline-radio', options: centerContents },
  description: { control: 'text', if: whenHeading },
  left: { control: 'select', options: leftContents },
  mode: { control: 'inline-radio', options: toolbarModeNames },
  right: { control: 'select', options: rightContents },
  title: { control: 'text', if: whenHeading },
}
