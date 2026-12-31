import { KeyboardIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import {
  Popover,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import type { ReactElement } from 'react'
import { defaultFlowShortcutsLabels } from '../lib/labels'
import { flowShortcutRowClassName } from '../lib/variants'
import type { FlowShortcutsLabels } from '../types'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

/** Props of `FlowShortcutsPopover`. */
export interface FlowShortcutsPopoverProps {
  /** Overrides of the default texts. */
  labels?: Partial<FlowShortcutsLabels>
}

/** Popover that lists the canvas keyboard shortcuts. */
export function FlowShortcutsPopover({
  labels: labelsProp,
}: Readonly<FlowShortcutsPopoverProps>): ReactElement {
  const texts = usePatternTexts('flowShortcuts', defaultFlowShortcutsLabels)
  const labels = { ...texts, ...labelsProp }
  const shortcuts: readonly (readonly [string, readonly string[]])[] = [
    [labels.select, ['V']],
    [labels.pan, ['H']],
    [labels.zoomIn, ['+']],
    [labels.zoomOut, ['-']],
    [labels.fit, ['Shift', '1']],
    [labels.actualSize, ['Shift', '0']],
    [labels.remove, ['Backspace']],
  ]
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            aria-label={labels.trigger}
            size="icon-sm"
            variant="outline"
          />
        }
      >
        <KeyboardIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverPopup align="start">
        <PopoverTitle className="mb-3">{labels.title}</PopoverTitle>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {shortcuts.map(([name, keys]) => (
            <li className={flowShortcutRowClassName} key={name}>
              <span>{name}</span>
              <KbdGroup>
                {keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </KbdGroup>
            </li>
          ))}
        </ul>
      </PopoverPopup>
    </Popover>
  )
}
