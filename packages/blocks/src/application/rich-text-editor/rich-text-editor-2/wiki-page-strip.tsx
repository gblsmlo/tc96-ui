import {
  ArrowsHorizontalIcon,
  type Icon,
  LockSimpleIcon,
  TextAaIcon,
} from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Toggle } from '@tc96/primitives/toggle'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import type { ReactElement } from 'react'
import type { RichTextEditor2Labels, RichTextEditor2Settings } from './types'
import { WikiOutlinePopover } from './wiki-outline'

const settingToggles: readonly {
  icon: Icon
  label: 'fullWidth' | 'lockPage' | 'smallText'
  setting: keyof RichTextEditor2Settings
}[] = [
  { icon: ArrowsHorizontalIcon, label: 'fullWidth', setting: 'fullWidth' },
  { icon: TextAaIcon, label: 'smallText', setting: 'smallText' },
  { icon: LockSimpleIcon, label: 'lockPage', setting: 'locked' },
]

/** The strip above the page: the outline trigger on narrow screens, the save state, the lock badge and the toggles of the page settings. */
export function WikiPageStrip({
  labels,
  onSettingChange,
  saveStatus,
  settings,
}: Readonly<{
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor2Labels
  /** Called with the setting key and its new value. */
  onSettingChange: (key: keyof RichTextEditor2Settings, value: boolean) => void
  /** Save state of the page, or `null` when the page is not saved by the app. */
  saveStatus: 'saved' | 'saving' | null
  /** The current page settings. */
  settings: RichTextEditor2Settings
}>): ReactElement {
  return (
    <div
      className="flex min-h-10 items-center gap-2 px-4 py-1"
      data-slot="wiki-page-strip"
    >
      <WikiOutlinePopover labels={labels} />
      <div className="ms-auto flex items-center gap-2">
        {saveStatus ? (
          <output
            className="text-muted-foreground text-sm"
            data-slot="wiki-save-status"
          >
            {labels[saveStatus]}
          </output>
        ) : null}
        {settings.locked ? (
          <Badge variant="secondary">{labels.locked}</Badge>
        ) : null}
        {settingToggles.map(({ icon: SettingIcon, label, setting }) => (
          <Tooltip key={setting}>
            <TooltipTrigger
              render={
                <Toggle
                  aria-label={labels[label]}
                  onPressedChange={(next) => onSettingChange(setting, next)}
                  pressed={settings[setting]}
                  size="sm"
                >
                  <SettingIcon aria-hidden="true" />
                </Toggle>
              }
            />
            <TooltipPopup>{labels[label]}</TooltipPopup>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}
