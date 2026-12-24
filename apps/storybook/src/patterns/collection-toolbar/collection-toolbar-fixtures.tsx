import {
  CollectionSearchField,
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  type CollectionToolbarMode,
  CollectionToolbarTitle,
  ViewSettingsMenu,
  ViewSwitcher,
} from '@tc96/patterns'
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import type { ArgTypes, Decorator } from '@storybook/react-vite'
import { useState } from 'react'
import { viewSettingsArgs } from '../view-settings/view-settings-fixtures.tsx'
import { viewSwitcherArgs } from '../view-switcher/view-switcher-fixtures.tsx'
import {
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

const toolbarModeNames = [
  'default',
  'plain',
] as const satisfies readonly CollectionToolbarMode[]

const leftContents = ['switcher', 'heading', 'search', 'none'] as const

const centerContents = ['none', 'search'] as const

const rightContents = [
  'settings-and-action',
  'settings',
  'action',
  'none',
] as const

export interface CollectionToolbarControls {
  ariaLabel: string
  center: (typeof centerContents)[number]
  description: string
  left: (typeof leftContents)[number]
  mode?: CollectionToolbarMode
  right: (typeof rightContents)[number]
  title: string
}

export const collectionToolbarControlArgs: CollectionToolbarControls = {
  ariaLabel: 'Controles da coleção',
  center: 'none',
  description: 'Acompanhe e organize o trabalho da equipe.',
  left: 'switcher',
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

export const CollectionToolbarCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-6xl p-6">
    <Story />
  </div>
)

const ignore = () => undefined

export function ComposedToolbar({
  ariaLabel,
  center,
  description,
  left,
  right,
  mode,
  title,
}: Readonly<CollectionToolbarControls>) {
  const [searchValue, setSearchValue] = useState('')
  const settingsMenu = <ViewSettingsMenu {...viewSettingsArgs} />

  const searchField = (
    <CollectionSearchField
      {...collectionSearchFieldPtBr}
      label="Buscar tarefas"
      onCommit={setSearchValue}
      placeholder="Buscar tarefas"
      value={searchValue}
    />
  )

  const heading = (
    <CollectionToolbarHeading>
      <CollectionToolbarTitle>{title}</CollectionToolbarTitle>
      <CollectionToolbarDescription>{description}</CollectionToolbarDescription>
    </CollectionToolbarHeading>
  )

  const leftContent = {
    heading,
    none: undefined,
    search: center === 'search' ? undefined : searchField,
    switcher: <ViewSwitcher {...viewSwitcherArgs} />,
  }[left]

  const action = <Action label="Nova tarefa" onClick={ignore} />

  const rightContent = {
    action,
    none: undefined,
    settings: settingsMenu,
    'settings-and-action': (
      <>
        {settingsMenu}
        {action}
      </>
    ),
  }[right]

  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      aria-label={ariaLabel}
      center={center === 'search' ? searchField : undefined}
      className={left === 'heading' ? 'min-h-14' : undefined}
      left={leftContent}
      mode={mode}
      right={rightContent}
    />
  )
}
