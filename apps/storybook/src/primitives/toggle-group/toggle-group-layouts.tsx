import {
  CalendarDotsIcon,
  KanbanIcon,
  ListBulletsIcon,
  TextBIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
  TextUnderlineIcon,
} from '@phosphor-icons/react'
import {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupProps,
  ToggleGroupSeparator,
} from '@tc96/primitives/toggle-group'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { Fragment, useState } from 'react'
import { alignments, disabledAlignment } from './toggle-group-variants.ts'

type ComposedToggleGroupProps = Omit<ToggleGroupProps, 'children'> & {
  disabledItem?: boolean
  icons?: boolean
  label?: string
  separators?: boolean
  text?: boolean
}

export const ComposedToggleGroup = ({
  defaultValue = ['left'],
  disabledItem,
  icons = true,
  label = 'Text alignment',
  separators,
  text,
  ...props
}: Readonly<ComposedToggleGroupProps>) => {
  const showText = text || !icons
  const separatorOrientation =
    props.orientation === 'vertical' ? 'horizontal' : 'vertical'
  return (
    <ToggleGroup
      aria-label={label || undefined}
      defaultValue={defaultValue}
      {...props}
    >
      {alignments.map(({ icon: Icon, label: itemLabel, value }, index) => (
        <Fragment key={value}>
          {separators && index > 0 ? (
            <ToggleGroupSeparator orientation={separatorOrientation} />
          ) : null}
          <ToggleGroupItem
            aria-label={showText ? undefined : itemLabel}
            disabled={disabledItem && value === disabledAlignment}
            value={value}
          >
            {icons ? <Icon aria-hidden="true" /> : null}
            {showText ? itemLabel : null}
          </ToggleGroupItem>
        </Fragment>
      ))}
    </ToggleGroup>
  )
}

export const viewModes = [
  { icon: ListBulletsIcon, label: 'List', value: 'list' },
  { icon: KanbanIcon, label: 'Board', value: 'board' },
  { icon: CalendarDotsIcon, label: 'Calendar', value: 'calendar' },
] as const

export type ViewMode = (typeof viewModes)[number]['value']

const isViewMode = (value: string | undefined): value is ViewMode =>
  viewModes.some((mode) => mode.value === value)

export const ViewSwitcher = () => {
  const [view, setView] = useState<ViewMode>('board')
  return (
    <ToggleGroup
      aria-label="View"
      onValueChange={(next) => {
        const [selected] = next
        if (!isViewMode(selected)) return
        setView(selected)
      }}
      value={[view]}
      variant="outline"
    >
      {viewModes.map(({ icon: Icon, label, value }, index) => (
        <Fragment key={value}>
          {index > 0 ? <ToggleGroupSeparator /> : null}
          <ToggleGroupItem value={value}>
            <Icon aria-hidden="true" />
            {label}
          </ToggleGroupItem>
        </Fragment>
      ))}
    </ToggleGroup>
  )
}

export const formattingMarks = [
  { icon: TextBIcon, label: 'Bold', shortcut: 'Ctrl+B', value: 'bold' },
  {
    icon: TextItalicIcon,
    label: 'Italic',
    shortcut: 'Ctrl+I',
    value: 'italic',
  },
  {
    icon: TextUnderlineIcon,
    label: 'Underline',
    shortcut: 'Ctrl+U',
    value: 'underline',
  },
  {
    icon: TextStrikethroughIcon,
    label: 'Strikethrough',
    shortcut: 'Ctrl+Shift+X',
    value: 'strikethrough',
  },
] as const

export const FormattingToolbar = ({
  onValueChange,
}: Readonly<{ onValueChange?: (value: string[]) => void }>) => (
  <ToggleGroup
    aria-label="Text formatting"
    defaultValue={['bold']}
    multiple
    onValueChange={onValueChange}
    size="sm"
  >
    {formattingMarks.map(({ icon: Icon, label, shortcut, value }) => (
      <Tooltip key={value}>
        <TooltipTrigger
          render={<ToggleGroupItem aria-label={label} value={value} />}
        >
          <Icon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipPopup>
          {label} <span className="text-muted-foreground">{shortcut}</span>
        </TooltipPopup>
      </Tooltip>
    ))}
  </ToggleGroup>
)
