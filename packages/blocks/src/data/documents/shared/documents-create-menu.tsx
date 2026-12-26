'use client'

import {
  CaretDownIcon,
  FileTextIcon,
  LinkSimpleIcon,
  NotePencilIcon,
  UploadSimpleIcon,
} from '@phosphor-icons/react'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { useRef } from 'react'
import type { documentsDefinition } from './documents-definition'
import { documentsCreateOptions } from './documents-options'
import type { DocumentsCreateOption, DocumentsPartsOptions } from './types'

const createIcons = {
  link: LinkSimpleIcon,
  note: NotePencilIcon,
  page: FileTextIcon,
} as const satisfies Record<DocumentsCreateOption, unknown>

/** The Novo menu of `Documents1`, through the `toolbarEnd` slot: each create option reports `create` with it, and Upload file reports the picked files as the `upload` event. It never creates or uploads anything. */
export function DocumentsCreateMenu({
  options,
  pending,
  report,
  texts,
}: Readonly<
  CollectionSlotProps<typeof documentsDefinition, DocumentsPartsOptions>
>) {
  const input = useRef<HTMLInputElement>(null)

  return (
    <>
      <Menu>
        <MenuTrigger
          disabled={pending}
          render={
            <ToolbarButton
              disabled={pending}
              render={<Button disabled={pending} type="button" />}
            />
          }
        >
          {texts.create}
          <CaretDownIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuPopup align="end">
          {documentsCreateOptions.map((option) => {
            const CreateIcon = createIcons[option]
            return (
              <MenuItem
                key={option}
                onClick={() => report({ option, type: 'create' })}
              >
                <CreateIcon aria-hidden="true" />
                {texts.createOptions[option]}
              </MenuItem>
            )
          })}
          <MenuSeparator />
          <MenuItem onClick={() => input.current?.click()}>
            <UploadSimpleIcon aria-hidden="true" />
            {texts.upload}
          </MenuItem>
        </MenuPopup>
      </Menu>
      <input
        accept={options.uploadAccept}
        data-slot="documents-upload-input"
        hidden
        multiple
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          event.target.value = ''
          if (files.length > 0)
            report({ event: 'upload', payload: files, type: 'event' })
        }}
        ref={input}
        tabIndex={-1}
        type="file"
      />
    </>
  )
}
