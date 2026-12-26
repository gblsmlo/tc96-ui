import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { ContactProposalCard } from '../shared/contact-proposal-card'
import { defaultCrmWidget7Labels } from './labels'
import type { CrmWidget7Props } from './types'

/** Contact summary card with a centered profile header: an avatar over the name, the email, an optional alert badge and an optional actions menu, then a stats strip, a list of items with formatted amounts and a button under them. It shows its skeleton while there is no contact and no error, so a missing contact reads as loading. */
export function CrmWidget7({
  actions,
  labels: labelsProp,
  onActionSelect,
  ...props
}: Readonly<CrmWidget7Props>) {
  const labels = { ...defaultCrmWidget7Labels, ...labelsProp }

  return (
    <ContactProposalCard
      {...props}
      align="center"
      contactMenu={
        actions?.length && onActionSelect ? (
          <Menu>
            <MenuTrigger
              render={
                <Button aria-label={labels.more} size="icon-sm" variant="ghost">
                  <DotsThreeIcon weight="bold" />
                </Button>
              }
            />
            <MenuPopup align="end">
              {actions.map((action) => (
                <MenuItem
                  key={action.id}
                  onClick={() => onActionSelect(action.id)}
                >
                  {action.label}
                </MenuItem>
              ))}
            </MenuPopup>
          </Menu>
        ) : null
      }
      labels={labels}
    />
  )
}
