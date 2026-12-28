import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { SettingsSelect } from '../../shared/settings-select'
import type { SettingsOption } from '../../shared/types'

/** The choice of a row that is on. */
export interface SettingsAgentChoice {
  /** Accessible name of the select. */
  ariaLabel: string
  /** The choices of the select. */
  items: SettingsOption[]
  /** Called with the picked value. Without it the value is text. */
  onValueChange?: (value: string) => void
  /** Value of the current choice. */
  value: string
}

/** Props of `SettingsAgentChoiceRow`. */
export interface SettingsAgentChoiceRowProps {
  /** The `SettingsRow` with the text of the item. */
  children: ReactNode
  /** The select of the item. Leave it out while the item is off. */
  choice?: SettingsAgentChoice
  /** What the row leads with, so the select lines up under its title. */
  leading: 'icon' | 'logo' | 'none'
  /** The switch of the item. */
  toggle: ReactNode
}

const choiceInset = {
  icon: 'ps-11',
  logo: 'ps-14',
  none: 'ps-0',
} as const satisfies Record<SettingsAgentChoiceRowProps['leading'], string>

/**
 * Places a settings row beside its select and its switch. In a narrow space the
 * select goes under the title, so the text keeps its width.
 */
export function SettingsAgentChoiceRow({
  children,
  choice,
  leading,
  toggle,
}: Readonly<SettingsAgentChoiceRowProps>) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
      {children}
      {choice ? (
        <div
          className={cn(
            'col-start-1 row-start-2 pb-3 sm:col-start-2 sm:row-start-1 sm:ps-0 sm:pb-0',
            choiceInset[leading],
          )}
        >
          {choice.onValueChange ? (
            <SettingsSelect
              ariaLabel={choice.ariaLabel}
              items={choice.items}
              onValueChange={choice.onValueChange}
              value={choice.value}
            />
          ) : (
            <Text
              className="block sm:w-44 sm:px-3"
              foreground="muted"
              render={<span />}
              size="sm"
            >
              {choice.items.find((item) => item.value === choice.value)
                ?.label ?? choice.value}
            </Text>
          )}
        </div>
      ) : null}
      <div className="col-start-2 row-start-1 flex sm:col-start-3">
        {toggle}
      </div>
    </div>
  )
}
