'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactNode } from 'react'
import { CollectionToolbar } from '../../collection-toolbar/components/collection-toolbar'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '../../collection-toolbar/components/collection-toolbar-heading'
import type { ViewSettingsSchema } from '../../collection-toolbar/view-settings/components'
import type {
  CollectionHeaderToolbarCreate,
  CollectionHeaderToolbarDescription,
} from '../lib/resolve-collection-toolbar'
import { Action } from '../shared/components/collection-action'
import type {
  CollectionDefinition,
  CollectionTexts,
  CollectionTextsOf,
  CollectionViewIds,
} from '../types/definition'
import type { CollectionCatalogsOf, CollectionIcon } from '../types/parts'
import type {
  CollectionAction,
  CollectionChangeOf,
  CollectionStateOf,
} from '../types/state'
import { CollectionSettings } from './collection-settings'
import { CollectionSwitcher } from './collection-switcher'

export interface CollectionHeaderToolbarProps<D extends CollectionDefinition> {
  definition: D
  description: CollectionHeaderToolbarDescription
  settings: ViewSettingsSchema | null
  state: CollectionStateOf<D>
  texts: CollectionTextsOf<D>
  icons: Readonly<Record<string, CollectionIcon | undefined>>
  catalogs: CollectionCatalogsOf<D>
  counts: { readonly [K in CollectionViewIds<D> | 'all']?: number } | undefined
  savedViews:
    | readonly {
        readonly id: string
        readonly label: string
        readonly icon?: string
      }[]
    | undefined
  savedViewModified: boolean
  savedViewsPending: boolean
  locale: string
  start: ReactNode
  end: ReactNode
  onChange: (change: CollectionChangeOf<D>) => void
  onAction: (action: CollectionAction<D>) => void
}

function CollectionCreate<D extends CollectionDefinition>({
  create,
  onAction,
}: Readonly<{
  create: CollectionHeaderToolbarCreate
  onAction: (action: CollectionAction<D>) => void
}>) {
  if (create.options.length === 0)
    return (
      <Action
        label={create.label}
        onClick={() => onAction({ type: 'create' })}
      />
    )

  return (
    <Menu>
      <MenuTrigger render={<ToolbarButton render={<Button type="button" />} />}>
        {create.label}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {create.options.map((option) => (
          <MenuItem
            key={option.id}
            onClick={() => onAction({ option: option.id, type: 'create' })}
          >
            {option.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

export function CollectionHeaderToolbar<D extends CollectionDefinition>({
  catalogs,
  counts,
  definition,
  description,
  end,
  icons,
  locale,
  onAction,
  onChange,
  savedViewModified,
  savedViews,
  savedViewsPending,
  settings,
  start,
  state,
  texts,
}: Readonly<CollectionHeaderToolbarProps<D>>) {
  const resolved: CollectionTexts = texts
  const { switcher } = description

  const left = switcher ? (
    <CollectionSwitcher
      counts={counts}
      definition={definition}
      icons={icons}
      locale={locale}
      modified={savedViewModified}
      onAction={onAction}
      onChange={onChange}
      pending={savedViewsPending}
      savedViews={savedViews}
      schema={switcher}
      state={state}
      texts={texts}
    />
  ) : description.title === '' ? undefined : (
    <CollectionToolbarHeading>
      <CollectionToolbarTitle>{description.title}</CollectionToolbarTitle>
    </CollectionToolbarHeading>
  )

  const { create } = description
  const right =
    start == null &&
    end == null &&
    settings === null &&
    create === null ? undefined : (
      <>
        {start}
        {settings === null ? null : (
          <CollectionSettings
            catalogs={catalogs}
            definition={definition}
            icons={icons}
            onAction={onAction}
            onChange={onChange}
            savePreference={description.savePreference}
            schema={settings}
            state={state}
            texts={texts}
          />
        )}
        {create === null ? null : (
          <CollectionCreate create={create} onAction={onAction} />
        )}
        {end}
      </>
    )

  return (
    <CollectionToolbar
      aria-label={resolved.toolbar}
      left={left}
      right={right}
    />
  )
}
