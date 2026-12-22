'use client'

import { CaretUpDownIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import type { NavbarOptionGroup } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarSwitcherProps {
  /** The options, in groups; a single group takes a `label` as the heading of the menu. */
  groups: NavbarOptionGroup[]
  /** An icon before the current option. Below `sm` it stays and the text goes. */
  icon?: ReactNode
  /** Accessible name of the button. It includes the current option, such as "Projeto: Atlas". */
  label: string
  /** Called with the id of the option picked. */
  onValueChange?: (id: string) => void
  /** Id of the current option. */
  value: string
  /** `ghost` reads as part of the page path, `outline` as a control. Defaults to `ghost`. */
  variant?: 'ghost' | 'outline'
}

/** A menu that picks one option, such as the project, the branch or the environment, and shows the current one. */
export function NavbarSwitcher({
  groups,
  icon,
  label,
  onValueChange,
  value,
  variant = 'ghost',
}: Readonly<NavbarSwitcherProps>): ReactElement {
  useNavbarContext('NavbarSwitcher')
  const current = groups
    .flatMap((group) => group.options)
    .find((option) => option.id === value)

  return (
    <Menu>
      <MenuTrigger
        render={<Button aria-label={label} size="sm" variant={variant} />}
      >
        {icon}
        {current?.tone ? (
          <Badge variant={current.tone}>{current.label}</Badge>
        ) : (
          <span
            className={icon ? 'max-w-40 truncate max-sm:hidden' : 'truncate'}
          >
            {current?.label}
          </span>
        )}
        <CaretUpDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="start" className="min-w-48">
        <MenuRadioGroup
          onValueChange={(next) => onValueChange?.(String(next))}
          value={value}
        >
          {groups.map((group, index) => (
            <MenuGroup key={group.label ?? group.options[0]?.id}>
              {index > 0 ? <MenuSeparator /> : null}
              {group.label ? (
                <MenuGroupLabel>{group.label}</MenuGroupLabel>
              ) : null}
              {group.options.map((option) => (
                <MenuRadioItem closeOnClick key={option.id} value={option.id}>
                  {option.icon}
                  <span className="truncate">{option.label}</span>
                  {option.badge}
                </MenuRadioItem>
              ))}
            </MenuGroup>
          ))}
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  )
}
