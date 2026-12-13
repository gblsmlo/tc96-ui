import { LockSimpleIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { MenuCheckboxItem } from '@tc96/primitives/menu'
import type { ReactNode } from 'react'
import type { RichTextEditor2Labels, RichTextEditor2Settings } from './types'

/** The page menu items that toggle full width, small text and the lock. */
export function WikiPageMenuItems({
  labels,
  onSettingChange,
  settings,
}: Readonly<{
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor2Labels
  /** Called with the setting key and its new value. */
  onSettingChange: (key: keyof RichTextEditor2Settings, value: boolean) => void
  /** The current page settings. */
  settings: RichTextEditor2Settings
}>) {
  return (
    <>
      <MenuCheckboxItem
        checked={settings.fullWidth}
        onCheckedChange={(next) => onSettingChange('fullWidth', next)}
      >
        {labels.fullWidth}
      </MenuCheckboxItem>
      <MenuCheckboxItem
        checked={settings.smallText}
        onCheckedChange={(next) => onSettingChange('smallText', next)}
      >
        {labels.smallText}
      </MenuCheckboxItem>
      <MenuCheckboxItem
        checked={settings.locked}
        onCheckedChange={(next) => onSettingChange('locked', next)}
      >
        {labels.lockPage}
      </MenuCheckboxItem>
    </>
  )
}

/** The badge shown when the page is locked. */
export function WikiLockBadge({
  labels,
}: Readonly<{
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor2Labels
}>) {
  return (
    <Badge variant="secondary">
      <LockSimpleIcon aria-hidden="true" />
      {labels.locked}
    </Badge>
  )
}

/**
 * The save state and lock badge of the page, passed to the navbar as its status.
 */
export function WikiPageStatus({
  labels,
  lockBadge,
  saveStatus,
}: Readonly<{
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor2Labels
  /**
   * The lock badge to show beside the status, or `null` when the page is not locked.
   */
  lockBadge: ReactNode
  /** Save state of the page, or `null` when nothing was saved yet. */
  saveStatus: 'saved' | 'saving' | null
}>) {
  return (
    <>
      {saveStatus ? (
        <output
          className="text-muted-foreground text-sm"
          data-slot="wiki-save-status"
        >
          {labels[saveStatus]}
        </output>
      ) : null}
      {lockBadge}
    </>
  )
}

/** The strip under the navbar that holds the outline trigger. */
export function WikiPageStrip({
  outline,
}: Readonly<{
  /** The outline trigger, shown on narrow screens. */
  outline: ReactNode
}>) {
  return (
    <div
      className="flex min-h-10 items-center gap-2 px-4 py-1 lg:hidden"
      data-slot="wiki-page-strip"
    >
      {outline}
    </div>
  )
}
