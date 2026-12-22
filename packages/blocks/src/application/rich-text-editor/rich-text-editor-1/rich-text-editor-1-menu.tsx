import {
  CaretDownIcon,
  CodeIcon,
  CopyIcon,
  EyeIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { RichTextEditor1CopyFormat, RichTextEditor1Labels } from './types'

/** The document menu, named by the current mode: edit or view mode, copy as HTML or text and clear. */
export function RichTextEditor1Menu({
  labels,
  onClear,
  onCopy,
  onReadOnlyChange,
  readOnly,
}: Readonly<{
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor1Labels
  /** Called when the clear action is chosen. */
  onClear: () => void
  /** Called with the format when a copy action is chosen; without it the copy items are not rendered. */
  onCopy?: ((format: RichTextEditor1CopyFormat) => void) | undefined
  /** Called with the new mode when the edit or view mode is chosen. */
  onReadOnlyChange: (readOnly: boolean) => void
  /** Whether the document is read only. */
  readOnly: boolean
}>) {
  return (
    <Menu>
      <MenuTrigger render={<Button size="sm" variant="ghost" />}>
        {readOnly ? (
          <EyeIcon aria-hidden="true" />
        ) : (
          <PencilSimpleIcon aria-hidden="true" />
        )}
        {readOnly ? labels.viewMode : labels.editMode}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuRadioGroup
          onValueChange={(value) => onReadOnlyChange(value === 'view')}
          value={readOnly ? 'view' : 'edit'}
        >
          <MenuRadioItem value="edit">{labels.editMode}</MenuRadioItem>
          <MenuRadioItem value="view">{labels.viewMode}</MenuRadioItem>
        </MenuRadioGroup>
        {onCopy ? (
          <>
            <MenuSeparator />
            <MenuItem onClick={() => onCopy('html')}>
              <CodeIcon aria-hidden="true" />
              {labels.copy.html}
            </MenuItem>
            <MenuItem onClick={() => onCopy('text')}>
              <CopyIcon aria-hidden="true" />
              {labels.copy.text}
            </MenuItem>
          </>
        ) : null}
        <MenuSeparator />
        <MenuItem disabled={readOnly} onClick={onClear} variant="destructive">
          <TrashIcon aria-hidden="true" />
          {labels.clear.confirm}
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}
