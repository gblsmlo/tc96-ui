import {
  CollectionSearchField,
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  type CollectionToolbarProps,
  CollectionToolbarTitle,
} from '@tc96/patterns'
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import { useState } from 'react'
import { Slot } from '../../test-utils/anatomy-slot'
import { viewSettingsControlArgs } from '../view-settings/view-settings-controls.ts'
import { viewModes } from '../view-settings/view-settings-data.tsx'
import { PropertySubmenusLayout } from '../view-settings/view-settings-layouts.tsx'
import { viewSwitcherControlArgs } from '../view-switcher/view-switcher-controls.ts'
import {
  ComposedViewSwitcher,
  type ComposedViewSwitcherProps,
} from '../view-switcher/view-switcher-layouts.tsx'
import type { CollectionToolbarControls } from './collection-toolbar-controls.ts'
import {
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

const ignore = () => undefined

export interface ComposedToolbarProps extends CollectionToolbarControls {
  switcher?: Partial<ComposedViewSwitcherProps>
}

export function ComposedToolbar({
  ariaLabel,
  center,
  description,
  left,
  right,
  switcher,
  mode,
  title,
}: Readonly<ComposedToolbarProps>) {
  const [searchValue, setSearchValue] = useState('')
  const settingsMenu = (
    <PropertySubmenusLayout {...viewSettingsControlArgs} modes={viewModes} />
  )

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
    switcher: (
      <ComposedViewSwitcher {...viewSwitcherControlArgs} {...switcher} />
    ),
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

type SlotsProps = Readonly<Pick<CollectionToolbarProps, 'mode'>>

export const DefaultSlots = ({ mode }: SlotsProps) => (
  <CollectionToolbar
    {...collectionToolbarPtBr}
    left={<Slot name="left" />}
    mode={mode}
    right={<Slot name="right" />}
  />
)

export const LeftCenterRightSlots = ({ mode }: SlotsProps) => (
  <CollectionToolbar
    {...collectionToolbarPtBr}
    center={<Slot name="center" />}
    left={<Slot name="left" />}
    mode={mode}
    right={<Slot name="right" />}
  />
)

export const CenterAndRightSlots = ({ mode }: SlotsProps) => (
  <CollectionToolbar
    {...collectionToolbarPtBr}
    center={<Slot name="center" />}
    mode={mode}
    right={<Slot name="right" />}
  />
)
