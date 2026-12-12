'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { Action } from '../../collection/shared/components/collection-action'
import { CollectionToolbar } from '../../collection-toolbar/components/collection-toolbar'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '../../collection-toolbar/components/collection-toolbar-heading'
import type { ViewSettingsSchema } from '../../collection-toolbar/view-settings/components'
import type {
  CollectionViewToolbarCreate,
  CollectionViewToolbarDescription,
} from '../lib/resolve-collection-view-toolbar'
import type {
  CollectionViewInput,
  CollectionViewTexts,
  CollectionViewTextsOf,
  CollectionViewViewIds,
} from '../types/definition'
import type {
  CollectionViewCatalogsOf,
  CollectionViewIcon,
} from '../types/parts'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewStateOf,
} from '../types/state'
import { CollectionViewSettings } from './collection-view-settings'
import { CollectionViewSwitcher } from './collection-view-switcher'

export interface CollectionViewToolbarProps<D extends CollectionViewInput> {
  definition: D
  description: CollectionViewToolbarDescription
  settings: ViewSettingsSchema | null
  state: CollectionViewStateOf<D>
  texts: CollectionViewTextsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  catalogs: CollectionViewCatalogsOf<D>
  counts:
    | { readonly [K in CollectionViewViewIds<D> | 'all']?: number }
    | undefined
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
  onChange: (change: CollectionViewChangeOf<D>) => void
  onAction: (action: CollectionViewAction<D>) => void
}

function CollectionViewCreate<D extends CollectionViewInput>({
  create,
  onAction,
}: Readonly<{
  create: CollectionViewToolbarCreate
  onAction: (action: CollectionViewAction<D>) => void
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

export function CollectionViewToolbar<D extends CollectionViewInput>({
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
}: Readonly<CollectionViewToolbarProps<D>>) {
  const resolved: CollectionViewTexts = texts
  const { switcher } = description

  const left = switcher ? (
    <CollectionViewSwitcher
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
          <CollectionViewSettings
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
          <CollectionViewCreate create={create} onAction={onAction} />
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
