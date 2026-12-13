import { CodeIcon, CopyIcon, TrashIcon } from '@phosphor-icons/react'
import {
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from '@tc96/primitives/menu'
import type { RichTextEditor1CopyFormat, RichTextEditor1Labels } from './types'

/** The page menu items: edit or view mode, copy as HTML or text and clear. */
export function RichTextEditor1MenuItems({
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
  /** Called with the format when a copy action is chosen. */
  onCopy: (format: RichTextEditor1CopyFormat) => void
  /** Called with the new mode when the edit or view mode is chosen. */
  onReadOnlyChange: (readOnly: boolean) => void
  /** Whether the document is read only. */
  readOnly: boolean
}>) {
  return (
    <>
      <MenuRadioGroup
        onValueChange={(value) => onReadOnlyChange(value === 'view')}
        value={readOnly ? 'view' : 'edit'}
      >
        <MenuRadioItem value="edit">{labels.editMode}</MenuRadioItem>
        <MenuRadioItem value="view">{labels.viewMode}</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuItem onClick={() => onCopy('html')}>
        <CodeIcon aria-hidden="true" />
        {labels.copy.html}
      </MenuItem>
      <MenuItem onClick={() => onCopy('text')}>
        <CopyIcon aria-hidden="true" />
        {labels.copy.text}
      </MenuItem>
      <MenuSeparator />
      <MenuItem disabled={readOnly} onClick={onClear} variant="destructive">
        <TrashIcon aria-hidden="true" />
        {labels.clear.confirm}
      </MenuItem>
    </>
  )
}
