'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import { SidebarSimpleIcon } from '@phosphor-icons/react'
import * as React from 'react'
import { useMediaQuery } from '@tc96/primitives/hooks/use-media-query'
import { cn } from '@tc96/utils'
import { Button } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import {
  Sheet,
  SheetHeader,
  SheetPopup,
  SheetTitle,
} from '@tc96/primitives/sheet'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'

const SIDEBAR_COOKIE_NAME: string = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE: number = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH: string = '16rem'
const SIDEBAR_WIDTH_MOBILE: string = '18rem'
const SIDEBAR_WIDTH_ICON: string = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT: string = 'b'

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-lg p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-64 group-has-data-[sidebar=menu-action]/menu-item:pe-8 aria-disabled:pointer-events-none aria-disabled:opacity-64 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:group-has-data-[sidebar=menu-action]/menu-item:pe-2 [&>span:last-child]:truncate [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default: 'h-8 text-sm',
        lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:group-has-data-[sidebar=menu-action]/menu-item:pe-0',
        sm: 'h-7 text-xs',
      },
      variant: {
        default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        outline:
          'bg-background ring-1 ring-sidebar-border hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:ring-sidebar-accent',
      },
    },
  },
)

async function saveOpenState(open: boolean): Promise<void> {
  await cookieStore.set({
    expires: Date.now() + SIDEBAR_COOKIE_MAX_AGE * 1000,
    name: SIDEBAR_COOKIE_NAME,
    path: '/',
    value: String(open),
  })
}

/** The texts the sidebar cannot take from its children, in the language of the app. */
export type SidebarLabels = {
  /** Accessible name of the sheet that holds the sidebar below the `md` breakpoint. */
  sidebar: string
  /** Name of `SidebarTrigger` and `SidebarRail`. */
  toggle: string
}

export type SidebarContextProps = {
  labels: SidebarLabels
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

export const SidebarContext: React.Context<SidebarContextProps | null> =
  React.createContext<SidebarContextProps | null>(null)

export function useSidebar(): SidebarContextProps {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.')
  }

  return context
}

/**
 * The wrapper that holds the sidebar state and lays the sidebar beside its `SidebarInset`. Every other `Sidebar*` part must render inside it.
 * Ctrl or Cmd plus `B` toggles the sidebar, and every change of the open state on screen is saved in the `sidebar_state` cookie for 7 days.
 * Below the `md` breakpoint the sidebar is a separate, closed-by-default sheet that `useSidebar` exposes as `openMobile`.
 */
export function SidebarProvider({
  defaultOpen = true,
  labels,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  /** Initial open state when `open` is not passed. Defaults to `true`. */
  defaultOpen?: boolean
  /** The sidebar has no text of its own, so both labels are required. */
  labels: SidebarLabels
  /** Controlled open state of the desktop sidebar. The mobile sheet is not controlled by it. */
  open?: boolean
  /** Called with the new desktop open state, including changes from the shortcut and the trigger. */
  onOpenChange?: (open: boolean) => void
}): React.ReactElement {
  const isMobile = useMediaQuery('max-md')
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === 'function' ? value(open) : value
      _setOpen(openState)
      setOpenProp?.(openState)
    },
    [setOpenProp, open],
  )

  const savedOpen = React.useRef(open)
  React.useEffect(() => {
    if (savedOpen.current === open) return
    savedOpen.current = open
    void saveOpenState(open)
  }, [open])

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? 'expanded' : 'collapsed'

  const { sidebar: sidebarLabel, toggle: toggleLabel } = labels
  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      isMobile,
      labels: { sidebar: sidebarLabel, toggle: toggleLabel },
      open,
      openMobile,
      setOpen,
      setOpenMobile,
      state,
      toggleSidebar,
    }),
    [
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      toggleSidebar,
      sidebarLabel,
      toggleLabel,
    ],
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={cn(
          'group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar',
          className,
        )}
        data-slot="sidebar-wrapper"
        style={
          {
            '--sidebar-width': SIDEBAR_WIDTH,
            '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

/**
 * The navigation panel. On desktop it is fixed to one side of the screen; below the `md` breakpoint it renders its children in a sheet instead.
 * With `collapsible="none"` it is a plain static column that never collapses and has no sheet.
 */
export function Sidebar({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  /** Screen edge the sidebar sits on, `left` by default. */
  side?: 'left' | 'right'
  /** `sidebar` is flush with the edge and has a border; `floating` and `inset` leave a gap around it, and `inset` expects a `SidebarInset` beside it. */
  variant?: 'sidebar' | 'floating' | 'inset'
  /** How it collapses: `offcanvas` slides out of view and out of the tab order, `icon` shrinks to an icon-only column, `none` never collapses. Defaults to `offcanvas`. */
  collapsible?: 'offcanvas' | 'icon' | 'none'
}): React.ReactElement {
  const { isMobile, labels, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === 'none') {
    return (
      <div
        className={cn(
          'flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground',
          className,
        )}
        data-slot="sidebar"
        style={style}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet onOpenChange={setOpenMobile} open={openMobile}>
        <SheetPopup
          className={cn('w-(--sidebar-width)', className)}
          data-mobile="true"
          data-sidebar="sidebar"
          data-slot="sidebar"
          showCloseButton={false}
          side={side}
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
              '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          {...props}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{labels.sidebar}</SheetTitle>
          </SheetHeader>
          <div
            className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground"
            data-slot="sidebar-inner"
          >
            {children}
          </div>
        </SheetPopup>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-collapsible={state === 'collapsed' ? collapsible : ''}
      data-side={side}
      data-slot="sidebar"
      data-state={state}
      data-variant={variant}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        className={cn(
          'relative w-(--sidebar-width) bg-transparent transition-[width] duration-medium ease-in-out',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
        )}
        data-slot="sidebar-gap"
      />
      <div
        className={cn(
          'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-medium ease-in-out md:flex',
          side === 'left'
            ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
            : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
          // Adjust the padding for floating and inset variants.
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
          className,
        )}
        data-slot="sidebar-container"
        style={style}
        {...props}
      >
        <div
          className="flex h-full w-full flex-col bg-sidebar transition-[visibility] duration-medium group-data-[collapsible=offcanvas]:invisible group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-(shadow:--sidebar-shadow)"
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

/** An icon button that toggles the sidebar; it opens the sheet on mobile. Its accessible name is `labels.toggle` of the `SidebarProvider`. */
export function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>): React.ReactElement {
  const { labels, toggleSidebar } = useSidebar()

  return (
    <Button
      className={className}
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event)
        toggleSidebar()
      }}
      size="icon-sm"
      variant="ghost"
      {...props}
    >
      <SidebarSimpleIcon aria-hidden="true" />
      <span className="sr-only">{labels.toggle}</span>
    </Button>
  )
}

/** A thin strip on the sidebar's edge that toggles it on click. It is out of the tab order, so it is a pointer shortcut only. Its name and `title` are `labels.toggle` of the `SidebarProvider`. */
export function SidebarRail({
  className,
  ...props
}: React.ComponentProps<'button'>): React.ReactElement {
  const { labels, toggleSidebar } = useSidebar()

  return (
    <button
      aria-label={labels.toggle}
      className={cn(
        'absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-[translate,left,right,background-color] ease-in-out after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex',
        'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
        '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
        'group-data-[collapsible=offcanvas]:visible group-data-[collapsible=offcanvas]:translate-x-0 hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:after:left-full',
        '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
        '[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
        className,
      )}
      data-sidebar="rail"
      data-slot="sidebar-rail"
      onClick={toggleSidebar}
      tabIndex={-1}
      title={labels.toggle}
      type="button"
      {...props}
    />
  )
}

/** The `main` area beside the sidebar. With `variant="inset"` it gets a margin, rounded corners and a shadow. */
export function SidebarInset({
  className,
  ...props
}: React.ComponentProps<'main'>): React.ReactElement {
  return (
    <main
      className={cn(
        'relative flex w-full flex-1 flex-col bg-background',
        'md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2 md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-(shadow:--sidebar-shadow)',
        className,
      )}
      data-slot="sidebar-inset"
      {...props}
    />
  )
}

/** A search or filter `Input` for the sidebar. */
export function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>): React.ReactElement {
  return (
    <Input
      className={className}
      data-sidebar="input"
      data-slot="sidebar-input"
      {...props}
    />
  )
}

/** The top block of the sidebar, outside the scrollable content; for a logo or a switcher. */
export function SidebarHeader({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('flex flex-col gap-2 p-2', className)}
      data-sidebar="header"
      data-slot="sidebar-header"
      {...props}
    />
  )
}

/** The bottom block of the sidebar, outside the scrollable content; for an account menu. */
export function SidebarFooter({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('flex flex-col gap-2 p-2', className)}
      data-sidebar="footer"
      data-slot="sidebar-footer"
      {...props}
    />
  )
}

/** A horizontal divider in the sidebar's border color. */
export function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>): React.ReactElement {
  return (
    <Separator
      className={cn('mx-2 w-auto bg-sidebar-border', className)}
      data-sidebar="separator"
      data-slot="sidebar-separator"
      {...props}
    />
  )
}

const sidebarContentVariants = cva(
  'flex flex-col gap-2 group-data-[collapsible=icon]:overflow-hidden',
  {
    defaultVariants: {
      align: 'top',
    },
    variants: {
      // A fixed height would cut the start of a menu taller than the sidebar, so only `top` uses it.
      align: {
        between: 'min-h-full justify-between',
        bottom: 'min-h-full justify-end',
        center: 'min-h-full justify-center',
        top: 'h-full',
      },
    },
  },
)

/** The scrollable middle of the sidebar, between the header and the footer. Its groups stack in a column. */
export function SidebarContent({
  align,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  /** Where the groups sit while they are shorter than the space: `top` (the default), `center`, `bottom`, or `between` to push the first to the top and the last to the bottom. */
  align?: 'top' | 'center' | 'bottom' | 'between'
}): React.ReactElement {
  return (
    <ScrollArea className="min-h-0 flex-1" fill overscrollContain scrollFade>
      <div
        className={cn(sidebarContentVariants({ align }), className)}
        data-sidebar="content"
        data-slot="sidebar-content"
        {...props}
      />
    </ScrollArea>
  )
}

/** A section of the sidebar content, usually a `SidebarGroupLabel` followed by a `SidebarGroupContent`. */
export function SidebarGroup({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('relative flex w-full min-w-0 flex-col p-2', className)}
      data-sidebar="group"
      data-slot="sidebar-group"
      {...props}
    />
  )
}

/** The small heading of a `SidebarGroup`. It fades out when the sidebar collapses to icons. */
export function SidebarGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex h-8 shrink-0 items-center rounded-lg px-2 font-medium text-sidebar-foreground text-xs outline-hidden ring-sidebar-ring transition-[margin,opacity] duration-medium ease-in-out focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
      'group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0',
      className,
    ),
    'data-sidebar': 'group-label',
    'data-slot': 'sidebar-group-label',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps(defaultProps, props),
    render,
  })
}

/** A small button in the top right corner of a `SidebarGroup`, such as an add action. Hidden when the sidebar collapses to icons. */
export function SidebarGroupAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<'button'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      "absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-lg p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
      // Increases the hit area of the button on mobile.
      'after:absolute after:-inset-2 md:after:hidden',
      'group-data-[collapsible=icon]:hidden',
      className,
    ),
    'data-sidebar': 'group-action',
    'data-slot': 'sidebar-group-action',
  }

  return useRender({
    defaultTagName: 'button',
    props: mergeProps(defaultProps, props),
    render,
  })
}

/** The body of a `SidebarGroup`, usually holding a `SidebarMenu`. */
export function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('w-full text-sm', className)}
      data-sidebar="group-content"
      data-slot="sidebar-group-content"
      {...props}
    />
  )
}

/** The `ul` of menu items. */
export function SidebarMenu({
  className,
  ...props
}: React.ComponentProps<'ul'>): React.ReactElement {
  return (
    <ul
      className={cn('flex w-full min-w-0 flex-col gap-1', className)}
      data-sidebar="menu"
      data-slot="sidebar-menu"
      {...props}
    />
  )
}

/** One `li` of a `SidebarMenu`; it is the positioning parent of the item's action and badge. */
export function SidebarMenuItem({
  className,
  ...props
}: React.ComponentProps<'li'>): React.ReactElement {
  return (
    <li
      className={cn('group/menu-item relative', className)}
      data-sidebar="menu-item"
      data-slot="sidebar-menu-item"
      {...props}
    />
  )
}

/**
 * The main button of a menu item; pass `render` to make it a link. A `SidebarMenuAction` or `SidebarMenuBadge` that follows it
 * makes room at its end. When the sidebar collapses to icons it shrinks to a square, so keep the label in the last `span`.
 */
export function SidebarMenuButton({
  isActive = false,
  variant = 'default',
  size = 'default',
  tooltip,
  className,
  render,
  ...props
}: useRender.ComponentProps<'button'> & {
  /** Marks the current page: sets `aria-current="page"` and `data-active`, and highlights the button. For a button that is not a page, such as a section toggle, pass `aria-current={undefined}`. */
  isActive?: boolean
  /** A label shown in a right-side tooltip, only while the sidebar is collapsed on desktop. A string is the tooltip content; an object is passed to `TooltipPopup`, and its `hidden` replaces that condition: `false` keeps the tooltip on in every state. */
  tooltip?: string | React.ComponentProps<typeof TooltipPopup>
} & VariantProps<typeof sidebarMenuButtonVariants>): React.ReactElement {
  const { isMobile, state } = useSidebar()

  const defaultProps = {
    'aria-current': isActive ? ('page' as const) : undefined,
    className: cn(sidebarMenuButtonVariants({ size, variant }), className),
    'data-active': isActive,
    'data-sidebar': 'menu-button',
    'data-size': size,
    'data-slot': 'sidebar-menu-button',
  }

  const buttonProps = mergeProps<'button'>(defaultProps, props)

  const buttonElement = useRender({
    defaultTagName: 'button',
    props: buttonProps,
    render,
  })

  if (!tooltip) {
    return buttonElement
  }

  const { hidden = state !== 'collapsed' || isMobile, ...popupProps } =
    typeof tooltip === 'string' ? { children: tooltip } : tooltip

  return (
    <Tooltip disabled={hidden}>
      <TooltipTrigger
        render={buttonElement as React.ReactElement<Record<string, unknown>>}
      />
      <TooltipPopup align="center" side="right" {...popupProps} />
    </Tooltip>
  )
}

/** A secondary button at the end of a menu item, such as a menu trigger. Place it after the `SidebarMenuButton`; hidden when the sidebar collapses to icons. */
export function SidebarMenuAction({
  className,
  showOnHover = false,
  render,
  ...props
}: useRender.ComponentProps<'button'> & {
  /** On `md` and up, shows the button only while the item is hovered or focused, or its menu is open. */
  showOnHover?: boolean
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      "absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-lg p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
      // Increases the hit area of the button on mobile.
      'after:absolute after:-inset-2 md:after:hidden',
      'peer-data-[size=sm]/menu-button:top-1',
      'peer-data-[size=default]/menu-button:top-1.5',
      'peer-data-[size=lg]/menu-button:top-2.5',
      'group-data-[collapsible=icon]:hidden',
      showOnHover &&
        'group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0',
      className,
    ),
    'data-sidebar': 'menu-action',
    'data-slot': 'sidebar-menu-action',
  }

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(defaultProps, props),
    render,
  })
}

/** A count or label at the end of a menu item. It ignores pointer events and is hidden when the sidebar collapses to icons. */
export function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-lg px-1 font-medium text-sidebar-foreground text-xs tabular-nums',
        'peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground',
        'peer-data-[size=sm]/menu-button:top-1',
        'peer-data-[size=default]/menu-button:top-1.5',
        'peer-data-[size=lg]/menu-button:top-2.5',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      data-sidebar="menu-badge"
      data-slot="sidebar-menu-badge"
      {...props}
    />
  )
}

/** A loading placeholder shaped like a menu item, with a text bar of random width between 50% and 90%. It announces nothing: mark the region that loads with `aria-busy`. */
export function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<'div'> & {
  /** Adds a square placeholder before the text bar. */
  showIcon?: boolean
}): React.ReactElement {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      className={cn('flex h-8 items-center gap-2 rounded-lg px-2', className)}
      data-sidebar="menu-skeleton"
      data-slot="sidebar-menu-skeleton"
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-lg"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            '--skeleton-width': width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

/** A nested `ul` of sub-items, indented under a left border. Hidden when the sidebar collapses to icons. */
export function SidebarMenuSub({
  className,
  ...props
}: React.ComponentProps<'ul'>): React.ReactElement {
  return (
    <ul
      className={cn(
        'mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-sidebar-border border-l px-2.5 py-0.5',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      data-sidebar="menu-sub"
      data-slot="sidebar-menu-sub"
      {...props}
    />
  )
}

/** One `li` of a `SidebarMenuSub`. */
export function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<'li'>): React.ReactElement {
  return (
    <li
      className={cn('group/menu-sub-item relative', className)}
      data-sidebar="menu-sub-item"
      data-slot="sidebar-menu-sub-item"
      {...props}
    />
  )
}

/** The link of a sub-item; renders an `a`, and `render` swaps the element. */
export function SidebarMenuSubButton({
  size = 'md',
  isActive = false,
  className,
  render,
  ...props
}: useRender.ComponentProps<'a'> & {
  /** Text size, `md` by default. */
  size?: 'sm' | 'md'
  /** Marks the current page: sets `aria-current="page"` and `data-active`, and highlights the link. */
  isActive?: boolean
}): React.ReactElement {
  const defaultProps = {
    'aria-current': isActive ? ('page' as const) : undefined,
    className: cn(
      "flex h-8 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-lg px-2 text-sidebar-foreground outline-hidden ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-64 aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:h-7 [&>span:last-child]:truncate [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
      'data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground',
      size === 'sm' && 'text-xs',
      size === 'md' && 'text-sm',
      'group-data-[collapsible=icon]:hidden',
      className,
    ),
    'data-active': isActive,
    'data-sidebar': 'menu-sub-button',
    'data-size': size,
    'data-slot': 'sidebar-menu-sub-button',
  }

  return useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(defaultProps, props),
    render,
  })
}
