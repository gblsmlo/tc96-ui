'use client'

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { mergeProps } from '@base-ui/react/merge-props'
import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { useRender } from '@base-ui/react/use-render'
import { CaretRightIcon, XIcon } from '@phosphor-icons/react'
import type React from 'react'
import { createContext, useContext } from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'

export type DrawerPosition = 'right' | 'left' | 'top' | 'bottom'

export type DrawerVariant = 'default' | 'straight' | 'inset'

const DrawerContext: React.Context<{ position: DrawerPosition }> =
  createContext<{ position: DrawerPosition }>({
    position: 'bottom',
  })

const directionMap: Record<
  DrawerPosition,
  DrawerPrimitive.Root.Props['swipeDirection']
> = {
  bottom: 'down',
  left: 'left',
  right: 'right',
  top: 'up',
}

/** Creates a handle that links a detached `DrawerTrigger` to a `Drawer` placed elsewhere. */
export const DrawerCreateHandle: typeof DrawerPrimitive.createHandle =
  DrawerPrimitive.createHandle

export interface DrawerProps extends DrawerPrimitive.Root.Props {
  /** The edge the drawer opens from. Sets the default `swipeDirection` that dismisses it and the placement of `DrawerPopup`, `DrawerSwipeArea` and `DrawerBar`. */
  position?: DrawerPosition
}

/** Root of a panel that slides in from an edge and is dismissed by swiping it back. Holds the open state; renders no element. Opens as a modal dialog. */
export function Drawer({
  swipeDirection,
  position = 'bottom',
  ...props
}: DrawerProps): React.ReactElement {
  return (
    <DrawerContext.Provider value={{ position }}>
      <DrawerPrimitive.Root
        swipeDirection={swipeDirection ?? directionMap[position]}
        {...props}
      />
    </DrawerContext.Provider>
  )
}

/** Portal that mounts the drawer parts outside the current tree. `DrawerPopup` already wraps itself in one. */
export const DrawerPortal: typeof DrawerPrimitive.Portal =
  DrawerPrimitive.Portal

/** The button that opens the drawer. Pass `handle` to detach it from `Drawer`. */
export function DrawerTrigger(
  props: DrawerPrimitive.Trigger.Props,
): React.ReactElement {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

/** A button that closes the drawer. Use `render` to show it as a `Button`. */
export function DrawerClose(
  props: DrawerPrimitive.Close.Props,
): React.ReactElement {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

export interface DrawerSwipeAreaProps extends DrawerPrimitive.SwipeArea.Props {
  /** The edge that hosts the area. Defaults to the `position` of `Drawer`. */
  position?: DrawerPosition
}

/** A 32px strip on the edge of the screen that opens the drawer when the user swipes from it. */
export function DrawerSwipeArea({
  className,
  position: positionProp,
  ...props
}: DrawerSwipeAreaProps): React.ReactElement {
  const { position: contextPosition } = useContext(DrawerContext)
  const position = positionProp ?? contextPosition

  return (
    <DrawerPrimitive.SwipeArea
      className={cn(
        'fixed z-overlay touch-none',
        position === 'bottom' && 'inset-x-0 bottom-0 h-8',
        position === 'top' && 'inset-x-0 top-0 h-8',
        position === 'left' && 'inset-y-0 left-0 w-8',
        position === 'right' && 'inset-y-0 right-0 w-8',
        className,
      )}
      data-slot="drawer-swipe-area"
      {...props}
    />
  )
}

/** The dimmed, blurred layer behind the drawer; it fades as the drawer is swiped. `DrawerPopup` renders it. */
export function DrawerBackdrop({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <DrawerPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-overlay bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress))] backdrop-blur-sm transition-opacity duration-medium ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute',
        className,
      )}
      data-slot="drawer-backdrop"
      {...props}
    />
  )
}

export interface DrawerViewportProps extends DrawerPrimitive.Viewport.Props {
  /** The edge the popup is pinned to. */
  position?: DrawerPosition
  /** `"inset"` adds a 16px gap around the popup from 640px up. */
  variant?: DrawerVariant
}

/** The fixed layer that holds the popup and places it on its `position`. `DrawerPopup` renders it. */
export function DrawerViewport({
  className,
  position,
  variant = 'default',
  ...props
}: DrawerViewportProps): React.ReactElement {
  return (
    <DrawerPrimitive.Viewport
      className={cn(
        'fixed inset-0 z-overlay [--bleed:--spacing(12)] [--inset:0px]',
        'touch-none',
        position === 'bottom' &&
          'grid grid-rows-[1fr_auto] pt-[max(--spacing(2),env(safe-area-inset-top,0px))] after:pointer-events-none after:fixed after:inset-x-0 after:bottom-0 after:h-(--bleed) after:bg-popover data-closed:after:opacity-0 has-[[data-swiping]]:after:opacity-0',
        position === 'top' && 'grid grid-rows-[auto_1fr] pb-12',
        position === 'left' && 'flex justify-start',
        position === 'right' && 'flex justify-end',
        variant === 'inset' && 'px-(--inset) sm:[--inset:--spacing(4)]',
        variant === 'inset' && position !== 'bottom' && 'pt-(--inset)',
        variant === 'inset' && position !== 'top' && 'pb-(--inset)',
        variant === 'inset' && position === 'bottom' && 'sm:after:hidden',
        className,
      )}
      data-slot="drawer-viewport"
      {...props}
    />
  )
}

export interface DrawerPopupProps extends DrawerPrimitive.Popup.Props {
  /** Shows the close button at the top end, labelled "Close" or with the text of the `LocaleProvider` unless `closeProps` says otherwise. Off by default, since the drawer is dismissed by swiping. */
  showCloseButton?: boolean
  /** Props for the close button, such as a different `aria-label`. */
  closeProps?: DrawerPrimitive.Close.Props
  /** The edge the popup sits on. Defaults to the `position` of `Drawer`. */
  position?: DrawerPosition
  /** `"default"` and `"inset"` round the corners that face the page; `"straight"` keeps them square and turns off the stacking scale of nested drawers. `"inset"` floats the popup 16px from the edges from 640px up. */
  variant?: DrawerVariant
  /** Shows the drag bar on the edge that faces the page. */
  showBar?: boolean
  /** Props for the portal the popup renders into. */
  portalProps?: DrawerPrimitive.Portal.Props
}

/**
 * The drawer itself: a portal with the backdrop, the viewport and a popup that follows the swipe.
 * A flex column that takes `DrawerHeader`, `DrawerPanel` and `DrawerFooter`. A bottom drawer reserves room for the virtual keyboard.
 * Drawers opened inside it stack behind it, scaled down. Named by `DrawerTitle` and described by `DrawerDescription`; focus stays inside.
 */
export function DrawerPopup({
  className,
  children,
  showCloseButton = false,
  closeProps,
  position: positionProp,
  variant = 'default',
  showBar = false,
  portalProps,
  ...props
}: DrawerPopupProps): React.ReactElement {
  const texts = usePrimitiveTexts()
  const { position: contextPosition } = useContext(DrawerContext)
  const position = positionProp ?? contextPosition

  const popup = (
    <DrawerPortal {...portalProps}>
      <DrawerBackdrop />
      <DrawerViewport position={position} variant={variant}>
        <DrawerPrimitive.Popup
          className={cn(
            'relative flex max-h-full min-h-0 w-full min-w-0 flex-col bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-(shadow:--popover-shadow) outline-none transition-[transform,box-shadow,height,background-color] duration-medium ease-out will-change-transform [--peek:calc(--spacing(6)-1px)] [--scale-base:calc(max(0,1-(var(--nested-drawers)*var(--stack-step))))] [--scale:clamp(0,calc(var(--scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--shrink:calc(1-var(--scale))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-step:0.05] before:pointer-events-none before:absolute before:inset-0 before:shadow-[0_1px_--theme(--color-black/4%)] after:pointer-events-none after:absolute after:bg-popover data-swiping:select-none data-nested-drawer-open:overflow-hidden data-nested-drawer-open:bg-[color-mix(in_srgb,var(--popover),var(--color-black)_calc(2%*(var(--nested-drawers)-var(--stack-progress))))] data-ending-style:shadow-transparent data-starting-style:shadow-transparent data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:data-nested-drawer-open:bg-[color-mix(in_srgb,var(--popover),var(--color-black)_calc(6%*(var(--nested-drawers)-var(--stack-progress))))] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            'touch-none',
            position === 'bottom' &&
              'z-1 transform-[translateY(calc(var(--keyboard-snap-offset)+var(--drawer-swipe-movement-y)))] data-ending-style:transform-[translateY(calc(100%+env(safe-area-inset-bottom,0px)+var(--inset)))] data-starting-style:transform-[translateY(calc(100%+env(safe-area-inset-bottom,0px)+var(--inset)))] row-start-2 -mb-[max(0px,calc(var(--keyboard-snap-offset)+clamp(0,1,var(--keyboard-snap-offset)/1px)*var(--drawer-swipe-movement-y,0px)))] border-t pb-[max(0px,calc(max(env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px))+var(--keyboard-snap-offset)+clamp(0,1,var(--keyboard-snap-offset)/1px)*var(--drawer-swipe-movement-y,0px)))] not-data-starting-style:not-data-ending-style:transition-[transform,box-shadow,height,background-color,margin,padding] [--keyboard-snap-offset:max(0px,calc(var(--drawer-snap-point-offset,0px)-var(--drawer-keyboard-inset,0px)))] after:inset-x-0 after:top-full after:h-(--bleed) has-data-[slot=drawer-bar]:pt-2 data-ending-style:mb-0 data-starting-style:mb-0 data-ending-style:pb-0 data-starting-style:pb-0',
            position === 'top' &&
              'data-starting-style:transform-[translateY(calc(-100%-var(--inset)))] data-ending-style:transform-[translateY(calc(-100%-var(--inset)))] transform-[translateY(var(--drawer-swipe-movement-y))] border-b after:inset-x-0 after:bottom-full after:h-(--bleed) has-data-[slot=drawer-bar]:pb-2',
            position === 'left' &&
              'data-starting-style:transform-[translateX(calc(-100%-var(--inset)))] data-ending-style:transform-[translateX(calc(-100%-var(--inset)))] transform-[translateX(var(--drawer-swipe-movement-x))] w-[calc(100%-(--spacing(12)))] max-w-md border-e after:inset-y-0 after:end-full after:w-(--bleed) has-data-[slot=drawer-bar]:pe-2',
            position === 'right' &&
              'transform-[translateX(var(--drawer-swipe-movement-x))] data-ending-style:transform-[translateX(calc(100%+var(--inset)))] data-starting-style:transform-[translateX(calc(100%+var(--inset)))] col-start-2 w-[calc(100%-(--spacing(12)))] max-w-md border-s after:inset-y-0 after:start-full after:w-(--bleed) has-data-[slot=drawer-bar]:ps-2',
            variant !== 'straight' &&
              cn(
                position === 'bottom' && 'rounded-t-2xl',
                position === 'top' &&
                  'rounded-b-2xl **:data-[slot=drawer-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
                position === 'left' &&
                  'rounded-e-2xl **:data-[slot=drawer-footer]:rounded-ee-[calc(var(--radius-2xl)-1px)]',
                position === 'right' &&
                  'rounded-s-2xl **:data-[slot=drawer-footer]:rounded-es-[calc(var(--radius-2xl)-1px)]',
              ),
            variant === 'default' &&
              cn(
                position === 'bottom' &&
                  'before:rounded-t-[calc(var(--radius-2xl)-1px)]',
                position === 'top' &&
                  'before:rounded-b-[calc(var(--radius-2xl)-1px)]',
                position === 'left' &&
                  'before:rounded-e-[calc(var(--radius-2xl)-1px)]',
                position === 'right' &&
                  'before:rounded-s-[calc(var(--radius-2xl)-1px)]',
              ),
            variant === 'inset' &&
              'before:hidden sm:rounded-2xl sm:border sm:after:bg-transparent sm:before:rounded-[calc(var(--radius-2xl)-1px)] sm:**:data-[slot=drawer-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
            variant === 'straight' && '[--stack-step:0]',
            (position === 'bottom' || position === 'top') &&
              'h-(--drawer-height,auto) [--height:max(0px,calc(var(--drawer-frontmost-height,var(--drawer-height))))] data-nested-drawer-open:h-(--height)',
            position === 'bottom' &&
              'data-nested-drawer-open:transform-[translateY(calc(var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--shrink)*var(--height))))_scale(var(--scale))] origin-[50%_calc(100%-var(--inset))]',
            position === 'top' &&
              'data-nested-drawer-open:transform-[translateY(calc(var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--shrink)*var(--height))))_scale(var(--scale))] origin-[50%_var(--inset)]',
            position === 'left' &&
              'data-nested-drawer-open:transform-[translateX(calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)))_scale(var(--scale))] origin-right',
            position === 'right' &&
              'data-nested-drawer-open:transform-[translateX(calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)))_scale(var(--scale))] origin-left',
            className,
          )}
          data-slot="drawer-popup"
          {...props}
        >
          {children}
          {showCloseButton && (
            <DrawerPrimitive.Close
              aria-label={texts.close}
              className="absolute end-2 top-2 z-1"
              render={<Button size="icon" variant="ghost" />}
              {...closeProps}
            >
              <XIcon aria-hidden="true" />
            </DrawerPrimitive.Close>
          )}
          {showBar && <DrawerBar />}
        </DrawerPrimitive.Popup>
      </DrawerViewport>
    </DrawerPortal>
  )

  return position === 'bottom' ? (
    <DrawerPrimitive.VirtualKeyboardProvider>
      {popup}
    </DrawerPrimitive.VirtualKeyboardProvider>
  ) : (
    popup
  )
}

export interface DrawerHeaderProps extends useRender.ComponentProps<'div'> {
  /** Lets the user select the text of the header. Off by default, so dragging the header swipes the drawer. */
  allowSelection?: boolean
}

/** Stacks the title and the description above the panel. Renders a `div`; change it with `render`. */
export function DrawerHeader({
  className,
  allowSelection = false,
  render,
  ...props
}: DrawerHeaderProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col gap-2 p-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pb-3 max-sm:pb-4',
      !allowSelection && 'cursor-default',
      className,
    ),
    'data-slot': 'drawer-header',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render: allowSelection ? <DrawerContent render={render} /> : render,
  })
}

export interface DrawerFooterProps extends useRender.ComponentProps<'div'> {
  /** `"default"` draws a top border on a muted background; `"bare"` leaves the footer without either. */
  variant?: 'default' | 'bare'
  /** Lets the user select the text of the footer. Turn it off so dragging the footer swipes the drawer. */
  allowSelection?: boolean
}

/** The actions row, pinned to the bottom of the popup and padded for the safe area. Renders a `div`; change it with `render`. */
export function DrawerFooter({
  className,
  variant = 'default',
  allowSelection = true,
  render,
  ...props
}: DrawerFooterProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col-reverse gap-2 px-6 pb-(--safe-area-inset-bottom,0px) sm:flex-row sm:justify-end',
      !allowSelection && 'cursor-default',
      variant === 'default' &&
        'border-t bg-muted/72 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+--spacing(4))]',
      variant === 'bare' &&
        'in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pt-3 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+--spacing(6))]',
      className,
    ),
    'data-slot': 'drawer-footer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render: allowSelection ? <DrawerContent render={render} /> : render,
  })
}

/** The heading that names the drawer for assistive technology. */
export function DrawerTitle({
  className,
  ...props
}: DrawerPrimitive.Title.Props): React.ReactElement {
  return (
    <DrawerPrimitive.Title
      className={cn('font-bold font-heading text-xl leading-none', className)}
      data-slot="drawer-title"
      {...props}
    />
  )
}

/** Supporting text that describes the drawer for assistive technology. */
export function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props): React.ReactElement {
  return (
    <DrawerPrimitive.Description
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="drawer-description"
      {...props}
    />
  )
}

export interface DrawerPanelProps extends useRender.ComponentProps<'div'> {
  /** Fades the edge of the panel that has more content to scroll to. Only applies while `scrollable`. */
  scrollFade?: boolean
  /** Wraps the content in a `ScrollArea`. Turn it off so the panel grows with its content and the drawer takes the swipe. */
  scrollable?: boolean
  /** Lets the user select the text of the panel. Turn it off so dragging the panel swipes the drawer. */
  allowSelection?: boolean
}

/** The body between the header and the footer. Scrolls on its own by default, while the header and footer stay in place. Renders a `div`; change it with `render`. */
export function DrawerPanel({
  className,
  scrollFade = true,
  scrollable = true,
  allowSelection = true,
  render,
  ...props
}: DrawerPanelProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'p-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-header])]:pt-1 in-[[data-slot=drawer-popup]:has([data-slot=drawer-footer]:not(.border-t))]:pb-1',
      !allowSelection && 'cursor-default',
      className,
    ),
    'data-slot': 'drawer-panel',
  }

  const content = useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render: allowSelection ? <DrawerContent render={render} /> : render,
  })

  if (scrollable) {
    return (
      <ScrollArea
        className="touch-auto"
        overscrollContain
        scrollFade={scrollFade}
      >
        {content}
      </ScrollArea>
    )
  }

  return content
}

export interface DrawerBarProps extends useRender.ComponentProps<'div'> {
  /** The edge the bar sits on. Defaults to the `position` of `Drawer`. */
  position?: DrawerPosition
}

/** The drag handle on the edge of the popup, hidden from assistive technology. `DrawerPopup` renders it when `showBar` is on. */
export function DrawerBar({
  className,
  position: positionProp,
  render,
  ...props
}: DrawerBarProps): React.ReactElement {
  const { position: contextPosition } = useContext(DrawerContext)
  const position = positionProp ?? contextPosition
  const horizontal = position === 'left' || position === 'right'
  const defaultProps = {
    'aria-hidden': true as const,
    className: cn(
      'absolute flex touch-none items-center justify-center p-3 before:rounded-full before:bg-input',
      horizontal
        ? 'inset-y-0 before:h-12 before:w-1'
        : 'inset-x-0 before:h-1 before:w-12',
      position === 'top' && 'bottom-0',
      position === 'bottom' && 'top-0',
      position === 'left' && 'right-0',
      position === 'right' && 'left-0',
      className,
    ),
    'data-slot': 'drawer-bar',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** Marks the region where pointer drags select text instead of swiping the drawer. `DrawerHeader`, `DrawerPanel` and `DrawerFooter` wrap themselves in it when `allowSelection` is on. */
export const DrawerContent: typeof DrawerPrimitive.Content =
  DrawerPrimitive.Content

/** A `nav` that lays out menu rows inside a drawer, with a negative margin that lines the rows up with the panel text. */
export function DrawerMenu({
  className,
  render,
  ...props
}: useRender.ComponentProps<'nav'>): React.ReactElement {
  const defaultProps = {
    className: cn('-m-2 flex flex-col', className),
    'data-slot': 'drawer-menu',
  }

  return useRender({
    defaultTagName: 'nav',
    props: mergeProps<'nav'>(defaultProps, props),
    render,
  })
}

export interface DrawerMenuItemProps extends useRender.ComponentProps<'button'> {
  /** `"destructive"` colors the row for an action that removes something. */
  variant?: 'default' | 'destructive'
}

/** A row of the menu that runs an action. Renders a `button`; change it with `render`. */
export function DrawerMenuItem({
  className,
  variant = 'default',
  render,
  disabled,
  ...props
}: DrawerMenuItemProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      "flex min-h-9 w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-64 data-[variant=destructive]:text-destructive-foreground sm:min-h-8 sm:text-sm [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4 [&>svg]:pointer-events-none [&>svg]:-mx-0.5 [&>svg]:shrink-0",
      className,
    ),
    'data-slot': 'drawer-menu-item',
    'data-variant': variant,
    disabled,
    type: 'button' as const,
  }

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(defaultProps, props),
    render,
  })
}

/** A 1px line between groups of rows. */
export function DrawerMenuSeparator({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('mx-2 my-1 h-px bg-border', className),
    'data-slot': 'drawer-menu-separator',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** Groups related rows. Pair it with `DrawerMenuGroupLabel`. */
export function DrawerMenuGroup({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('flex flex-col', className),
    'data-slot': 'drawer-menu-group',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The small caption that names a group of rows. */
export function DrawerMenuGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'px-2 py-1.5 font-medium text-muted-foreground text-xs',
      className,
    ),
    'data-slot': 'drawer-menu-group-label',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** A row that opens a nested drawer, with a caret at the end. */
export function DrawerMenuTrigger({
  className,
  children,
  ...props
}: DrawerPrimitive.Trigger.Props): React.ReactElement {
  return (
    <DrawerTrigger
      className={cn(
        "flex min-h-9 w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none hover:bg-accent hover:text-accent-foreground sm:min-h-8 sm:text-sm [&_svg:not(:last-child)]:-mx-0.5 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="drawer-menu-trigger"
      {...props}
    >
      {children}
      <CaretRightIcon
        aria-hidden="true"
        className="ms-auto -me-0.5 opacity-80"
      />
    </DrawerTrigger>
  )
}

export interface DrawerMenuCheckboxItemProps
  extends CheckboxPrimitive.Root.Props {
  /** `"default"` shows a check at the start; `"switch"` shows a switch at the end. */
  variant?: 'default' | 'switch'
  /** Replaces the root element. */
  render?: React.ReactElement
}

/** A row that toggles an option. Shows a check mark or a switch, depending on `variant`. */
export function DrawerMenuCheckboxItem({
  className,
  children,
  checked,
  defaultChecked,
  onCheckedChange,
  variant = 'default',
  disabled,
  render,
  ...props
}: DrawerMenuCheckboxItemProps): React.ReactElement {
  return (
    <CheckboxPrimitive.Root
      checked={checked}
      className={cn(
        "grid min-h-9 w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none hover:bg-accent hover:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-64 sm:min-h-8 sm:text-sm [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
        variant === 'switch'
          ? 'grid-cols-[minmax(0,1fr)_auto] gap-4 pe-1.5'
          : 'grid-cols-[1rem_minmax(0,1fr)] pe-4',
        className,
      )}
      data-slot="drawer-menu-checkbox-item"
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={onCheckedChange}
      render={render}
      {...props}
    >
      {variant === 'switch' ? (
        <>
          <span className="wrap-anywhere col-start-1 min-w-0">{children}</span>
          <CheckboxPrimitive.Indicator
            className="inset-shadow-[0_1px_--theme(--color-black/4%)] col-start-2 inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full p-px outline-none transition-[background-color,box-shadow] duration-normal [--thumb-size:--spacing(4)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-checked:bg-primary data-unchecked:bg-input data-disabled:opacity-64 sm:[--thumb-size:--spacing(3)]"
            keepMounted
          >
            <span className="pointer-events-none block aspect-square h-full in-[[data-slot=drawer-menu-checkbox-item][data-checked]]:origin-[var(--thumb-size)_50%] origin-left in-[[data-slot=drawer-menu-checkbox-item][data-checked]]:translate-x-[calc(var(--thumb-size)-4px)] in-[[data-slot=drawer-menu-checkbox-item]:active]:not-data-disabled:scale-x-110 in-[[data-slot=drawer-menu-checkbox-item]:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.10)] rounded-(--thumb-size) bg-background shadow-(shadow:--input-shadow) will-change-transform [transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s] rtl:in-[[data-slot=drawer-menu-checkbox-item][data-checked]]:origin-left rtl:origin-right rtl:in-[[data-slot=drawer-menu-checkbox-item][data-checked]]:-translate-x-[calc(var(--thumb-size)-4px)]" />
          </CheckboxPrimitive.Indicator>
        </>
      ) : (
        <>
          <CheckboxPrimitive.Indicator className="col-start-1">
            <svg
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
            </svg>
          </CheckboxPrimitive.Indicator>
          <span className="wrap-anywhere col-start-2 min-w-0">{children}</span>
        </>
      )}
    </CheckboxPrimitive.Root>
  )
}

/** Holds a set of `DrawerMenuRadioItem` rows of which one is chosen. */
export function DrawerMenuRadioGroup({
  className,
  ...props
}: RadioGroupPrimitive.Props): React.ReactElement {
  return (
    <RadioGroupPrimitive
      className={cn('flex flex-col', className)}
      data-slot="drawer-menu-radio-group"
      {...props}
    />
  )
}

export interface DrawerMenuRadioItemProps extends RadioPrimitive.Root.Props {
  /** The value this row stands for in its `DrawerMenuRadioGroup`. */
  value: string
  /** Replaces the root element. */
  render?: React.ReactElement
}

/** A row that chooses one value of its group, with a check at the start of the chosen one. */
export function DrawerMenuRadioItem({
  className,
  children,
  value,
  disabled,
  render,
  ...props
}: DrawerMenuRadioItemProps): React.ReactElement {
  return (
    <RadioPrimitive.Root
      className={cn(
        "grid min-h-9 w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none hover:bg-accent hover:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-64 sm:min-h-8 sm:text-sm [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
        'grid-cols-[1rem_minmax(0,1fr)] items-center pe-4',
        className,
      )}
      data-slot="drawer-menu-radio-item"
      disabled={disabled}
      render={render}
      value={value}
      {...props}
    >
      <RadioPrimitive.Indicator className="col-start-1">
        <svg
          fill="none"
          height="24"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
        </svg>
      </RadioPrimitive.Indicator>
      <span className="wrap-anywhere col-start-2 min-w-0">{children}</span>
    </RadioPrimitive.Root>
  )
}

export { DrawerPrimitive }
