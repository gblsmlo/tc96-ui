'use client'

import { renderAnchor } from '@tc96/primitives/render-anchor'
import { cn } from '@tc96/utils'
import { type ReactElement, type ReactNode, useMemo } from 'react'
import {
  type NavbarLabels,
  type NavbarRenderLink,
  defaultNavbarLabels,
} from '../../core'
import {
  NavbarContext,
  type NavbarContextValue,
} from '../../store/navbar-context'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export interface NavbarProps {
  /** `NavbarStart`, `NavbarCenter` and `NavbarEnd`, each optional, then any `NavbarRow`. */
  children?: ReactNode
  /**
   * Overrides the texts of the parts; every visible or accessible text has an English default.
   */
  labels?: Partial<NavbarLabels>
  /**
   * Renders every link (brand, breadcrumb, links) so the app router owns navigation; defaults to a plain anchor.
   */
  renderLink?: NavbarRenderLink
}

/**
 * The bar at the top of a page, an app or a site, with a start, a center and an end. It gives its parts the texts and the link renderer.
 * It is the `banner` landmark when it sits outside `main`, and its parts take no `className`: the app fills the slots and picks the options.
 */
export function Navbar({
  children,
  labels,
  renderLink = renderAnchor,
}: Readonly<NavbarProps>): ReactElement {
  const texts = usePatternTexts('navbar', defaultNavbarLabels)
  const context = useMemo<NavbarContextValue>(
    () => ({ labels: { ...texts, ...labels }, renderLink }),
    [labels, renderLink, texts],
  )

  return (
    <NavbarContext.Provider value={context}>
      <header
        className="grid w-full shrink-0 grid-cols-[minmax(0,auto)_minmax(0,1fr)_max-content] items-center gap-x-4 border-b bg-background px-4 text-foreground md:has-data-[align=center]:grid-cols-[minmax(0,1fr)_minmax(0,auto)_minmax(max-content,1fr)]"
        data-slot="navbar"
      >
        {children}
      </header>
    </NavbarContext.Provider>
  )
}

export interface NavbarStartProps {
  /** What identifies the page: a brand, a title, a breadcrumb or a switcher. */
  children?: ReactNode
}

/** The start of the bar. It gives way first when the space runs out. */
export function NavbarStart({
  children,
}: Readonly<NavbarStartProps>): ReactElement {
  return (
    <div
      className="col-start-1 flex min-h-14 min-w-0 items-center gap-3"
      data-slot="navbar-start"
    >
      {children}
    </div>
  )
}

const centerAlignment = {
  center: 'justify-center-safe',
  end: 'justify-end-safe',
  start: 'justify-start',
}

export interface NavbarCenterProps {
  /** Where the content sits between the start and the end; `center` is the middle of the bar from `md` up, whatever the sides hold. Defaults to `center`. */
  align?: 'start' | 'center' | 'end'
  /** Links, tabs, a search field or a form. */
  children?: ReactNode
}

/** The middle of the bar. Content wider than the space scrolls sideways. */
export function NavbarCenter({
  align = 'center',
  children,
}: Readonly<NavbarCenterProps>): ReactElement {
  return (
    <div
      className={cn(
        'col-start-2 flex min-h-14 min-w-0 items-center gap-2 overflow-x-auto px-1',
        centerAlignment[align],
      )}
      data-align={align}
      data-slot="navbar-center"
    >
      {children}
    </div>
  )
}

export interface NavbarEndProps {
  /** Actions, notifications and the account menu. */
  children?: ReactNode
}

/** The end of the bar. It keeps its width. */
export function NavbarEnd({
  children,
}: Readonly<NavbarEndProps>): ReactElement {
  return (
    <div
      className="col-start-3 flex min-h-14 items-center justify-end gap-2"
      data-slot="navbar-end"
    >
      {children}
    </div>
  )
}

export interface NavbarRowProps {
  /** Controls of the page, such as filters and a search. */
  children?: ReactNode
}

/** A second line under the bar, which wraps on small screens. */
export function NavbarRow({
  children,
}: Readonly<NavbarRowProps>): ReactElement {
  return (
    <div
      className="col-span-full -mx-4 flex min-h-12 flex-wrap items-center gap-2 border-t px-4 py-2"
      data-slot="navbar-row"
    >
      {children}
    </div>
  )
}
