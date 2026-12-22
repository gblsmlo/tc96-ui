'use client'

import { CaretDownIcon, ListIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { cn } from '@tc96/utils'
import { type ReactElement, useState } from 'react'
import { MergedLink } from '../../components/merged-link'
import type {
  NavbarLinkGroup,
  NavbarLinksItem,
  NavbarRenderLink,
} from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

interface LinkGroupProps {
  group: NavbarLinkGroup
  onSelect: () => void
  renderLink: NavbarRenderLink
}

function LinkGroup({
  group,
  onSelect,
  renderLink,
}: Readonly<LinkGroupProps>): ReactElement {
  return (
    <div className="grid content-start gap-1">
      {group.label ? (
        <p className="px-2 font-medium text-muted-foreground text-xs">
          {group.label}
        </p>
      ) : null}
      <ul className="grid gap-1">
        {group.links.map((link) => (
          <li key={link.href}>
            <MergedLink
              className="flex items-start gap-3 rounded-lg p-2 hover:bg-accent"
              href={link.href}
              onSelect={onSelect}
              renderLink={renderLink}
            >
              {link.icon ? (
                <IconFrame aria-hidden="true" shape="rounded" size="sm">
                  {link.icon}
                </IconFrame>
              ) : null}
              <span className="grid gap-0.5">
                <span className="font-medium text-sm">{link.label}</span>
                {link.description ? (
                  <span className="text-muted-foreground text-xs">
                    {link.description}
                  </span>
                ) : null}
              </span>
            </MergedLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export interface NavbarLinksProps {
  /** The links; an item with `groups` opens a panel with more links. */
  items: NavbarLinksItem[]
  /** Opens the panels on hover too. Defaults to `false`. */
  openOnHover?: boolean
}

/** The links of a site, for `NavbarCenter`. Below `md` they leave the bar and `NavbarLinksMenu` holds them. */
export function NavbarLinks({
  items,
  openOnHover = false,
}: Readonly<NavbarLinksProps>): ReactElement {
  const { labels, renderLink } = useNavbarContext('NavbarLinks')
  const [openPanel, setOpenPanel] = useState<string | null>(null)

  return (
    <nav aria-label={labels.navigation} className="max-md:hidden">
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.label}>
            {item.groups ? (
              <Popover
                onOpenChange={(open) => setOpenPanel(open ? item.label : null)}
                open={openPanel === item.label}
              >
                <PopoverTrigger
                  className="group"
                  closeDelay={120}
                  delay={80}
                  openOnHover={openOnHover}
                  render={<Button size="sm" variant="ghost" />}
                >
                  {item.label}
                  <CaretDownIcon
                    aria-hidden="true"
                    className="transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
                  />
                </PopoverTrigger>
                <PopoverPopup
                  align="start"
                  aria-label={item.label}
                  className="max-w-[calc(100vw-2rem)]"
                >
                  <div
                    className={cn(
                      'grid w-[34rem] max-w-full gap-x-4 gap-y-3',
                      item.groups.length > 1 ? 'grid-cols-2' : 'grid-cols-1',
                    )}
                  >
                    {item.groups.map((group) => (
                      <LinkGroup
                        group={group}
                        key={group.label ?? group.links[0]?.href}
                        onSelect={() => setOpenPanel(null)}
                        renderLink={renderLink}
                      />
                    ))}
                  </div>
                </PopoverPopup>
              </Popover>
            ) : (
              <Button render={renderLink(item.href)} size="sm" variant="ghost">
                {item.label}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export interface NavbarLinksMenuProps {
  /** The same `items` of `NavbarLinks`. */
  items: NavbarLinksItem[]
}

/** The button that opens the links of a site in a sheet, for `NavbarEnd`. It shows only below `md`. */
export function NavbarLinksMenu({
  items,
}: Readonly<NavbarLinksMenuProps>): ReactElement {
  const { labels, renderLink } = useNavbarContext('NavbarLinksMenu')
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button
            aria-label={labels.openMenu}
            className="md:hidden"
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <ListIcon aria-hidden="true" />
      </SheetTrigger>
      <SheetPopup closeProps={{ 'aria-label': labels.closeMenu }} side="right">
        <SheetHeader>
          <SheetTitle>{labels.menuTitle}</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <nav aria-label={labels.navigation} className="grid gap-5">
            {items.map((item) =>
              item.groups ? (
                <section className="grid gap-2" key={item.label}>
                  <p className="font-semibold text-sm">{item.label}</p>
                  {item.groups.map((group) => (
                    <LinkGroup
                      group={group}
                      key={group.label ?? group.links[0]?.href}
                      onSelect={close}
                      renderLink={renderLink}
                    />
                  ))}
                </section>
              ) : (
                <MergedLink
                  className="font-semibold text-sm"
                  href={item.href}
                  key={item.label}
                  onSelect={close}
                  renderLink={renderLink}
                >
                  {item.label}
                </MergedLink>
              ),
            )}
          </nav>
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  )
}
