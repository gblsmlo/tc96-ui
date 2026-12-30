'use client'

import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { mergeProps } from '@base-ui/react/merge-props'
import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { useRender } from '@base-ui/react/use-render'
import {
  type ComposerEditorOptions,
  ComposerEditorProvider,
  type ComposerItemValue,
  type ComposerTokenPart,
  focusComposerInput,
  getComposerText,
  useComposerAnchorContext,
  useComposerEditorContext,
  useComposerInputLayout,
  useComposerItem,
  useComposerSuggestionsContext,
} from '@tc96/primitives/lib/composer-editor'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type {
  ComponentProps,
  MouseEvent,
  PointerEvent,
  ReactElement,
  ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'

interface ComposerPopupProps extends ComponentProps<
  typeof PopoverPrimitive.Popup
> {
  /** The element the popup is placed against. Defaults to the composer. */
  anchor?: ComponentProps<typeof PopoverPrimitive.Positioner>['anchor']
  /** The side of the anchor the popup opens on, `"top"` by default. */
  side?: ComponentProps<typeof PopoverPrimitive.Positioner>['side']
  /** How the popup aligns to the anchor along that side, `"start"` by default. */
  align?: ComponentProps<typeof PopoverPrimitive.Positioner>['align']
  /** Distance in pixels between the anchor and the popup, `4` by default. */
  sideOffset?: ComponentProps<typeof PopoverPrimitive.Positioner>['sideOffset']
  /** Offset in pixels along the alignment axis. */
  alignOffset?: ComponentProps<
    typeof PopoverPrimitive.Positioner
  >['alignOffset']
  /** Class name for the positioner element that wraps the popup. */
  positionerClassName?: string
  /** Props for the portal the popup renders into. */
  portalProps?: ComponentProps<typeof PopoverPrimitive.Portal>
}

type ComposerFormProps = useRender.ComponentProps<'form'>
export type ComposerLayout = 'stacked' | 'adaptive'
type ComposerTokenVariant = 'default' | 'chip'
const composerTokenClassName =
  'wrap-break-word inline cursor-default align-baseline font-normal text-primary data-[variant=default]:font-medium data-[variant=chip]:box-decoration-clone data-[variant=chip]:rounded-md data-[variant=chip]:bg-accent data-[variant=chip]:px-1.5 data-[variant=chip]:py-px data-[variant=chip]:text-accent-foreground [&_[data-slot=composer-token-icon]:empty]:hidden [&_[data-slot=composer-token-icon]>svg]:size-3.5'

function ComposerFrame({
  className,
  layout = 'stacked',
  render,
  ref,
  name,
  children,
  ...props
}: ComposerFormProps & { layout?: ComposerLayout }): ReactElement {
  const editor = useComposerEditorContext()
  const anchorRef = useComposerAnchorContext()
  const defaultProps = {
    'data-slot': 'composer',
    'data-layout': layout,
    'data-base-ui-swipe-ignore': '',
    onMouseDown: (event: MouseEvent<HTMLFormElement>): void => {
      focusComposerInput(event, true)
    },
    onClick: (event: MouseEvent<HTMLFormElement>): void => {
      focusComposerInput(event, false)
    },
    'data-disabled': editor?.disabled ? '' : undefined,
    'data-readonly': editor?.readOnly ? '' : undefined,
    children: (
      <>
        {children}
        {name && (
          <input
            type="hidden"
            name={name}
            value={getComposerText(editor?.value ?? [])}
            disabled={editor?.disabled}
          />
        )}
      </>
    ),
    className: cn(
      'relative flex min-h-0 min-w-0 cursor-text flex-col rounded-(--composer-radius) border border-input bg-background not-dark:bg-clip-padding pb-[calc(var(--composer-padding)-1px)] text-foreground shadow-(shadow:--input-shadow) ring-ring/24 transition-shadow [--composer-radius:var(--radius-xl)] [--composer-max-rows:4] [--composer-padding:--spacing(2)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--composer-radius)-1px)] not-data-disabled:not-has-[[data-slot=composer-input]:focus-visible]:not-has-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] has-[[data-slot=composer-input]:focus-visible]:has-aria-invalid:border-destructive/64 has-[[data-slot=composer-input]:focus-visible]:has-aria-invalid:ring-destructive/16 has-[[data-slot=composer-input]:focus-visible]:border-ring has-aria-invalid:border-destructive/36 has-[[data-slot=composer-input]:focus-visible]:shadow-none has-aria-invalid:shadow-none has-[[data-slot=composer-input]:focus-visible]:ring-[3px] aria-invalid:border-destructive/36 aria-invalid:shadow-none data-disabled:opacity-64 data-disabled:shadow-none dark:bg-input/32 dark:aria-invalid:ring-destructive/24 dark:has-aria-invalid:ring-destructive/24 dark:not-data-disabled:not-has-[[data-slot=composer-input]:focus-visible]:not-has-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] md:[--composer-max-rows:8]',
      'data-[layout=adaptive]:data-multiline:grid-rows-[minmax(0,1fr)_auto] data-[layout=adaptive]:grid data-[layout=adaptive]:grid-cols-[auto_minmax(0,1fr)_auto] data-[layout=adaptive]:items-center data-[layout=adaptive]:not-data-multiline:px-[calc(--spacing(2)-1px)] data-[layout=adaptive]:not-data-multiline:pt-[calc(var(--composer-padding)-1px)]',
      className,
    ),
  }
  return useRender({
    defaultTagName: 'form',
    render,
    ref: [anchorRef ?? null, ref ?? null],
    props: mergeProps<'form'>(defaultProps, editor?.formProps ?? {}, props),
  })
}

export interface ComposerProps
  extends
    Omit<ComposerFormProps, 'defaultValue' | 'onSubmit' | 'name'>,
    ComposerEditorOptions {
  /** `"stacked"` puts the actions on a row under the input. `"adaptive"` keeps one line with the actions beside the input until the text wraps, then stacks them. */
  layout?: ComposerLayout
  /** The draft, for a controlled composer. A list of text and token parts. */
  value?: ComposerEditorOptions['value']
  /** The initial draft of an uncontrolled composer. `reset` returns to it. */
  defaultValue?: ComposerEditorOptions['defaultValue']
  /** Called when the draft changes, with the new value and the reason: `"input"`, `"selection"`, `"history"` or `"reset"`. */
  onValueChange?: ComposerEditorOptions['onValueChange']
  /** Called with the draft when the user submits it, by Enter or by `ComposerSubmit`. The composer keeps the draft; clear it in the handler. */
  onSubmit?: ComposerEditorOptions['onSubmit']
  /** Called when the active trigger query changes, with `null` when none is open. Use it to load items. */
  onQueryChange?: ComposerEditorOptions['onQueryChange']
  /** Called when the user picks an item of an `action` kind, with the item and the query that found it. The typed trigger text is removed. */
  onAction?: ComposerEditorOptions['onAction']
  /** Lets Enter submit the draft while the suggestions popup is open but has no items. */
  submitOnEmptySuggestions?: ComposerEditorOptions['submitOnEmptySuggestions']
  /** The trigger characters, such as `@` and `/`, each with its items. Needs the `contenteditable` input. */
  triggers?: ComposerEditorOptions['triggers']
  /** Disables the input and the submit button and dims the composer. */
  disabled?: ComposerEditorOptions['disabled']
  /** Keeps the draft selectable but not editable. */
  readOnly?: ComposerEditorOptions['readOnly']
  /** Disables submitting, by Enter and by `ComposerSubmit`, while the user can still type. */
  submitDisabled?: ComposerEditorOptions['submitDisabled']
  /** Allows submitting an empty draft. */
  allowEmpty?: ComposerEditorOptions['allowEmpty']
  /** When Enter submits: `"always"`, `"never"` (Enter adds a line) or `"desktop"` (Enter submits on desktop only). `"always"` by default. */
  submitOnEnter?: ComposerEditorOptions['submitOnEnter']
  /** Adds a hidden input with this name that carries the plain text of the draft, so a native form submit sends it. */
  name?: ComposerEditorOptions['name']
  /** Builds the text a screen reader announces when the number of suggestions changes. */
  getSuggestionsAnnouncement?: ComposerEditorOptions['getSuggestionsAnnouncement']
}

/**
 * A message box: a rich input that holds text and tokens, with an actions row and optional suggestions.
 * Renders a `form` that owns the draft and the focus; click anywhere in it to focus the input. It is a compound: `ComposerInput`, `ComposerActions` with `ComposerActionGroup`s and a `ComposerSubmit`, and for suggestions a `ComposerPopup` with a `ComposerList`.
 * Enter submits unless `submitOnEnter` says otherwise; Shift+Enter adds a line. Use `useComposerContext` in a child to read the draft or to call `submit`, `reset` and `insertTrigger`.
 */
export function Composer({
  layout,
  value,
  defaultValue,
  onValueChange,
  onSubmit,
  onQueryChange,
  onAction,
  submitOnEmptySuggestions,
  triggers,
  disabled,
  readOnly,
  submitDisabled,
  allowEmpty,
  submitOnEnter,
  name,
  getSuggestionsAnnouncement,
  ...frameProps
}: ComposerProps): ReactElement {
  return (
    <ComposerEditorProvider
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      onSubmit={onSubmit}
      onQueryChange={onQueryChange}
      onAction={onAction}
      submitOnEmptySuggestions={submitOnEmptySuggestions}
      triggers={triggers}
      disabled={disabled}
      readOnly={readOnly}
      submitDisabled={submitDisabled}
      allowEmpty={allowEmpty}
      submitOnEnter={submitOnEnter}
      getSuggestionsAnnouncement={getSuggestionsAnnouncement}
    >
      <ComposerFrame {...frameProps} layout={layout} name={name} />
    </ComposerEditorProvider>
  )
}

export interface ComposerInputProps extends useRender.ComponentProps<'div'> {
  /** Text shown while the input is empty. */
  placeholder?: string
  /** Draws each token of the draft. Returns a `ComposerToken` or any node; the default is a plain `ComposerToken`. */
  renderToken?: (token: ComposerTokenPart) => ReactNode
}

/**
 * The editable area, a scrolling `contenteditable` `div` that grows to `--composer-max-rows` lines and then scrolls.
 * Pass `render={<textarea />}` for a plain-text input; tokens and suggestions need the default element. Give it an `aria-label`: it has the `textbox` role and no visible label.
 */
export function ComposerInput({
  className,
  placeholder,
  renderToken,
  render,
  ref,
  ...props
}: ComposerInputProps): ReactElement {
  const editor = useComposerEditorContext()
  const suggestions = useComposerSuggestionsContext()
  const tokenHosts = editor?.tokenHosts
  const { scrollRef, inputRef: layoutInputRef } = useComposerInputLayout()
  const textarea = editor?.isTextarea ?? false
  const { ref: editorRef, ...editorProps } = editor?.inputProps ?? {}
  const defaultProps = {
    'data-slot': 'composer-input',
    ...(render === undefined
      ? {
          contentEditable: true,
          role: 'textbox' as const,
          'aria-multiline': true as const,
          suppressContentEditableWarning: true,
        }
      : {}),
    'data-empty':
      !textarea && editor?.isEmpty && !editor.isComposing ? '' : undefined,
    ...(textarea ? { placeholder } : {}),
    'data-placeholder': placeholder,
    'aria-placeholder': editor ? placeholder : undefined,
    className: cn(
      'field-sizing-content wrap-anywhere relative block min-h-[calc(var(--composer-min-rows,1)*1lh+--spacing(2))] w-full min-w-0 resize-none whitespace-pre-wrap border-0 bg-transparent in-[[data-layout=adaptive]:not([data-multiline])]:px-1 px-[calc(--spacing(3)-1px)] py-1 outline-none placeholder:text-muted-foreground/72 data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:text-muted-foreground/72 data-empty:before:content-[attr(data-placeholder)] md:in-data-[layout=adaptive]:min-h-[calc(var(--composer-min-rows,1)*1lh+--spacing(2))] md:min-h-[calc(var(--composer-min-rows,2)*1lh+--spacing(2))]',
      className,
    ),
  }
  const inputBehaviorProps = textarea
    ? {
        contentEditable: undefined,
        disabled: editor?.disabled,
        readOnly: editor?.readOnly,
      }
    : (suggestions?.inputProps ?? {})
  const input = useRender({
    defaultTagName: 'div',
    render,
    ref: [editorRef ?? null, layoutInputRef, ref ?? null],
    props: mergeProps<'div'>(
      defaultProps,
      editorProps,
      inputBehaviorProps,
      props,
    ),
  })
  return (
    <>
      <ScrollArea
        ref={scrollRef}
        className="in-[[data-layout=adaptive][data-multiline]]:col-span-full in-[[data-layout=adaptive][data-multiline]]:col-start-1 in-data-[layout=adaptive]:col-start-2 in-data-[layout=adaptive]:row-start-1 flex h-auto! min-h-0 min-w-0 flex-col in-[[data-layout=adaptive][data-multiline]]:self-stretch in-[[data-layout=adaptive]:not([data-multiline])]:rounded-none rounded-t-[inherit] text-base [--composer-scroll-padding:var(--composer-padding)] in-[[data-layout=adaptive]:not([data-multiline])]:[--composer-scroll-padding:0px] **:data-[slot=scroll-area-viewport]:h-auto! **:data-[slot=scroll-area-viewport]:max-h-[min(var(--composer-max-height,calc(var(--composer-max-rows,8)*var(--composer-line-height,1lh)+var(--composer-input-padding,--spacing(2))+var(--composer-scroll-padding))),50dvh)] **:data-[slot=scroll-area-viewport]:min-h-0 **:data-[slot=scroll-area-content]:pt-[max(0px,calc(var(--composer-scroll-padding)-1px))] **:data-[slot=scroll-area-viewport]:pb-0! md:text-sm"
        data-slot="composer-scroll-area"
        overscrollContain
        scrollFade
      >
        {input}
      </ScrollArea>
      {tokenHosts?.map((host, index) => {
        const node = host.parentElement
        if (!node) return null
        const token: ComposerTokenPart = {
          type: node.dataset.composerToken === 'action' ? 'action' : 'mention',
          id: node.dataset.id ?? '',
          label: node.dataset.label ?? '',
          trigger: node.dataset.trigger ?? '@',
          ...(node.dataset.kind ? { kind: node.dataset.kind } : {}),
          ...(node.dataset.data !== undefined
            ? { data: node.dataset.data }
            : {}),
          ...(node.dataset.text !== undefined
            ? { text: node.dataset.text }
            : {}),
        }
        return createPortal(
          renderToken?.(token) ?? <ComposerToken token={token} />,
          host,
          String(index),
        )
      })}
    </>
  )
}

export interface ComposerTokenProps extends Omit<
  ComponentProps<'span'>,
  'contentEditable'
> {
  /** `"default"` shows the trigger character before the label in the primary color. `"chip"` shows the label on a tinted chip, with the `icon`. */
  variant?: ComposerTokenVariant
  /** The part of the draft this token draws. */
  token: ComposerTokenPart
  /** An icon at the start of a `"chip"` token. Hidden from assistive technology. */
  icon?: ReactNode
}

/** An inline, non-editable mention or action in the draft. Its label is `token.label` unless `children` replace it. */
export function ComposerToken({
  variant = 'default',
  token,
  icon,
  children,
  className,
  ...props
}: ComposerTokenProps): ReactElement {
  return (
    <span
      className={cn(composerTokenClassName, className)}
      contentEditable={false}
      data-kind={token.kind}
      data-slot="composer-token"
      data-type={token.type}
      data-variant={variant}
      {...props}
    >
      {variant === 'chip' && icon && (
        <span
          aria-hidden="true"
          className="inline whitespace-nowrap opacity-80 after:content-['\2060\00a0'] [&>svg]:inline-block [&>svg]:align-[-0.125em]"
          data-slot="composer-token-icon"
        >
          {icon}
        </span>
      )}
      <span data-slot="composer-token-label">
        {variant === 'default' && token.trigger}
        {children ?? token.label}
      </span>
    </span>
  )
}

/** The floating list of suggestions, anchored to the composer and opened while a trigger query is active. Takes no focus: the input keeps it and the keyboard moves the highlight. Holds a `ComposerStatus` and a `ComposerList`. */
export function ComposerPopup({
  className,
  anchor,
  side = 'top',
  align = 'start',
  sideOffset = 4,
  alignOffset,
  positionerClassName,
  portalProps,
  ...props
}: ComposerPopupProps): ReactElement {
  const anchorRef = useComposerAnchorContext()
  const editor = useComposerEditorContext()
  return (
    <PopoverPrimitive.Portal {...portalProps}>
      <PopoverPrimitive.Positioner
        anchor={anchor ?? anchorRef ?? undefined}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className={cn('z-overlay w-(--anchor-width)', positionerClassName)}
        data-slot="composer-positioner"
      >
        <PopoverPrimitive.Popup
          className={cn(
            'relative w-(--anchor-width) max-w-(--available-width) rounded-lg border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-(shadow:--popover-shadow) outline-none transition-opacity before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:invisible data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
          data-slot="composer-popup"
          role={editor ? 'presentation' : undefined}
          initialFocus={editor ? false : undefined}
          finalFocus={editor ? false : undefined}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

export interface ComposerListProps extends Omit<
  useRender.ComponentProps<'div'>,
  'children'
> {
  /** The rows, or a function called for each filtered suggestion with the item and its index. */
  children?: ReactNode | ((item: ComposerItemValue, index: number) => ReactNode)
}

/** The `listbox` of suggestions, scrolling up to 16rem. Pass a function as `children` to render one `ComposerItem` per suggestion. */
export function ComposerList({
  className,
  children,
  render,
  ref,
  ...props
}: ComposerListProps): ReactElement {
  const texts = usePrimitiveTexts()
  const suggestions = useComposerSuggestionsContext()
  const defaultProps = {
    'data-slot': 'composer-list',
    id: suggestions?.listId,
    role: suggestions ? 'listbox' : undefined,
    'aria-label': suggestions ? texts.suggestions : undefined,
    children:
      typeof children === 'function'
        ? (suggestions?.items as readonly ComposerItemValue[] | undefined)?.map(
            children,
          )
        : children,
    className: cn(
      'not-empty:scroll-py-1 not-empty:p-1 in-data-has-overflow-y:pe-3',
      className,
    ),
  }
  const list = useRender({
    defaultTagName: 'div',
    render,
    ref: [suggestions?.registerList ?? null, ref ?? null],
    props: mergeProps<'div'>(defaultProps, props),
  })
  return (
    <ScrollArea
      className="h-auto! **:data-[slot=scroll-area-viewport]:h-auto! **:data-[slot=scroll-area-viewport]:max-h-[min(var(--available-height),16rem)]"
      overscrollContain
      scrollbarGutter
      scrollFade
    >
      {list}
    </ScrollArea>
  )
}

export interface ComposerItemProps extends Omit<
  useRender.ComponentProps<
    'button',
    { highlighted: boolean; disabled: boolean }
  >,
  'value'
> {
  /** The suggestion this row stands for. Choosing it inserts a token, or calls `onAction` for an action item. A `disabled` item cannot be chosen. */
  value?: ComposerItemValue
}

/** One suggestion, an `option` of the list. The highlighted row carries `data-highlighted`. */
export function ComposerItem({
  className,
  value,
  disabled: disabledProp,
  render,
  ref,
  ...props
}: ComposerItemProps): ReactElement {
  const disabled = Boolean(disabledProp || value?.disabled)
  const item = useComposerItem(value, disabled)
  const { highlighted } = item
  const defaultProps = {
    ...item.props,
    type: 'button' as const,
    'data-slot': 'composer-item',
    disabled,
    className: cn(
      'flex min-h-8 w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-start text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm',
      className,
    ),
  }
  return useRender({
    defaultTagName: 'button',
    render,
    ref: [item.ref, ref ?? null],
    state: { highlighted, disabled },
    props: mergeProps<'button'>(defaultProps, props),
  })
}

/** A live message inside the popup, such as "Searching people…" while the items load. Collapses when empty. */
export function ComposerStatus({
  className,
  render,
  ref,
  ...props
}: useRender.ComponentProps<'div'>): ReactElement {
  const defaultProps = {
    role: 'status',
    'data-slot': 'composer-status',
    className: cn(
      'px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0',
      className,
    ),
  }
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: mergeProps<'div'>(defaultProps, props),
  })
}

/** The row under the input that holds the action groups. In the `adaptive` layout it sits beside a one-line input. */
export function ComposerActions({
  className,
  ...props
}: ComponentProps<'div'>): ReactElement {
  return (
    <div
      className={cn(
        'in-data-[layout=adaptive]:col-span-full in-data-[layout=adaptive]:row-start-2 mx-[calc(--spacing(2)-1px)] flex in-[[data-layout=adaptive]:not([data-multiline])]:contents shrink-0 items-center justify-between gap-2',
        className,
      )}
      data-slot="composer-actions"
      {...props}
    />
  )
}

export interface ComposerActionGroupProps extends ComponentProps<'div'> {
  /** `"start"` keeps the group at the start of the row; `"end"` pushes it to the end. */
  align?: 'start' | 'end'
}

/** A cluster of buttons inside `ComposerActions`. Use one `"start"` group for attach or mention buttons and one `"end"` group for the submit button. */
export function ComposerActionGroup({
  className,
  align = 'start',
  ...props
}: ComposerActionGroupProps): ReactElement {
  return (
    <div
      className={cn(
        'in-[[data-layout=adaptive]:not([data-multiline])]:row-start-1 flex min-w-0 flex-wrap items-center gap-1',
        align === 'start'
          ? 'in-[[data-layout=adaptive]:not([data-multiline])]:col-start-1 in-[[data-layout=adaptive]:not([data-multiline])]:me-2'
          : 'in-[[data-layout=adaptive]:not([data-multiline])]:col-start-3 in-[[data-layout=adaptive]:not([data-multiline])]:ms-2 ms-auto justify-end',
        className,
      )}
      data-align={align}
      data-slot="composer-action-group"
      {...props}
    />
  )
}

/** The button that submits the draft. Disabled while the draft is empty or `submitDisabled`; style it with `render={<Button />}`. Keeps the focus in the input when pressed. */
export function ComposerSubmit({
  disabled,
  className,
  style,
  render,
  ref,
  ...props
}: Omit<ComponentProps<typeof ButtonPrimitive>, 'type'>): ReactElement {
  const editor = useComposerEditorContext()
  const defaultProps = {
    'data-slot': 'composer-submit',
    type: 'button' as const,
    disabled: disabled ?? !editor?.canSubmit,
    onPointerDown: (event: PointerEvent<HTMLButtonElement>): void => {
      const input = editor?.rootRef.current?.querySelector(
        '[data-slot="composer-input"]',
      )
      if (
        event.button === 0 &&
        input === event.currentTarget.ownerDocument.activeElement
      ) {
        event.preventDefault()
      }
    },
    onClick: (event: MouseEvent<HTMLButtonElement>): void => {
      if (event.defaultPrevented || disabled) return
      event.preventDefault()
      editor?.submit()
    },
  }
  return (
    <ButtonPrimitive
      {...mergeProps<'button'>(defaultProps, props)}
      className={className}
      style={style}
      render={render}
      ref={ref}
    />
  )
}

export {
  type ComposerChangeDetails,
  type ComposerItemValue,
  type ComposerPart,
  type ComposerQuery,
  type ComposerTokenPart,
  type ComposerTrigger,
  type ComposerValue,
  getComposerText,
  useComposerContext,
  useComposerFilter,
} from '@tc96/primitives/lib/composer-editor'
export type { ComposerPopupProps, ComposerTokenVariant }
