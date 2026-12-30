import { CaretUpDownIcon } from '@phosphor-icons/react'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@tc96/primitives/sidebar'
import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'

export interface ShellIdentityProps {
  /** Shows the avatar or the logo only. */
  compact?: boolean
  /** The second line, such as an email or a plan. */
  detail?: string
  /** The avatar or the logo. */
  media: ReactNode
  /** The name of the person or of the workspace. */
  name: string
}

function Identity({
  detail,
  media,
  name,
}: Readonly<Omit<ShellIdentityProps, 'compact'>>): ReactElement {
  return (
    <>
      {media}
      <span className="grid flex-1 text-start">
        <Text
          foreground="inherit"
          leading="tight"
          size="sm"
          truncate
          weight="medium"
        >
          {name}
        </Text>
        {detail ? (
          <Text foreground="inherit" size="xs" truncate>
            {detail}
          </Text>
        ) : null}
      </span>
    </>
  )
}

const compactLook = (compact: boolean, hint: string) =>
  compact
    ? { className: 'h-8 p-0', tooltip: { children: hint, hidden: false } }
    : {}

/** Who or what is signed in, in the sidebar, with nothing to pick. */
export function ShellIdentity({
  compact = false,
  ...identity
}: Readonly<ShellIdentityProps>): ReactElement {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          render={<div />}
          size="lg"
          {...compactLook(compact, identity.name)}
        >
          <Identity {...identity} />
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export interface ShellIdentityMenuProps extends ShellIdentityProps {
  /** Side of the button the menu lines up with. */
  align: 'start' | 'end'
  /** The items of the menu. */
  children: ReactNode
  /** The tooltip of the compact button. */
  compactHint: string
  /** The tooltip while the sidebar is collapsed. */
  hint: string
}

/** Who or what is signed in, as the button of a menu that opens beside the sidebar. */
export function ShellIdentityMenu({
  align,
  children,
  compact = false,
  compactHint,
  hint,
  ...identity
}: Readonly<ShellIdentityMenuProps>): ReactElement {
  const { isMobile } = useSidebar()
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Menu>
          <MenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={hint}
                {...compactLook(compact, compactHint)}
              />
            }
          >
            <Identity {...identity} />
            <CaretUpDownIcon aria-hidden="true" className="ms-auto" />
          </MenuTrigger>
          <MenuPopup
            align={align}
            className="min-w-56"
            side={isMobile ? 'bottom' : 'right'}
          >
            {children}
          </MenuPopup>
        </Menu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
