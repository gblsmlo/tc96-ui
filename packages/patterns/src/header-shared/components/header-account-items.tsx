import { SignOutIcon } from '@phosphor-icons/react'
import {
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import type { HeaderAction, HeaderLabels, HeaderTheme } from '../core'

interface HeaderAccountItemsProps {
  actions?: HeaderAction[]
  children?: ReactNode
  heading: ReactNode
  labels: HeaderLabels
  onSignOut?: () => void
  onThemeChange?: (theme: HeaderTheme) => void
  theme?: HeaderTheme
}

export function HeaderAccountItems({
  actions,
  children,
  heading,
  labels,
  onSignOut,
  onThemeChange,
  theme,
}: Readonly<HeaderAccountItemsProps>): ReactElement {
  const themes: { label: string; value: HeaderTheme }[] = [
    { label: labels.themeLight, value: 'light' },
    { label: labels.themeDark, value: 'dark' },
    { label: labels.themeSystem, value: 'system' },
  ]

  return (
    <>
      <MenuGroup>
        <MenuGroupLabel>{heading}</MenuGroupLabel>
        {actions?.map((action) => (
          <MenuItem
            key={action.label}
            onClick={action.onSelect}
            variant={action.variant}
          >
            {action.icon}
            {action.label}
          </MenuItem>
        ))}
        {children}
      </MenuGroup>
      {theme && onThemeChange ? (
        <>
          <MenuSeparator />
          <MenuGroup>
            <MenuGroupLabel>{labels.theme}</MenuGroupLabel>
            <MenuRadioGroup
              onValueChange={(value) => onThemeChange(value as HeaderTheme)}
              value={theme}
            >
              {themes.map((option) => (
                <MenuRadioItem key={option.value} value={option.value}>
                  {option.label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuGroup>
        </>
      ) : null}
      {onSignOut ? (
        <>
          <MenuSeparator />
          <MenuItem onClick={onSignOut}>
            <SignOutIcon aria-hidden="true" />
            {labels.signOut}
          </MenuItem>
        </>
      ) : null}
    </>
  )
}
