import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
  TextUnderlineIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupProps,
  ToggleGroupSeparator,
} from '@tc96/primitives/toggle-group'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { Fragment } from 'react'

export const toggleGroupArgs = {
  'aria-label': 'Text alignment',
  defaultValue: ['left'],
}

const alignments = [
  { icon: TextAlignLeftIcon, label: 'Left', value: 'left' },
  { icon: TextAlignCenterIcon, label: 'Center', value: 'center' },
  { icon: TextAlignRightIcon, label: 'Right', value: 'right' },
] as const

type ComposedToggleGroupProps = Omit<ToggleGroupProps, 'children'> & {
  disabledItem?: boolean
  icons?: boolean
  separators?: boolean
  text?: boolean
}

export const ComposedToggleGroup = ({
  disabledItem,
  icons = true,
  separators,
  text,
  ...props
}: Readonly<ComposedToggleGroupProps>) => {
  const showText = text || !icons
  const separatorOrientation =
    props.orientation === 'vertical' ? 'horizontal' : 'vertical'
  return (
    <ToggleGroup {...props}>
      {alignments.map(({ icon: Icon, label, value }, index) => (
        <Fragment key={value}>
          {separators && index > 0 ? (
            <ToggleGroupSeparator orientation={separatorOrientation} />
          ) : null}
          <ToggleGroupItem
            aria-label={showText ? undefined : label}
            disabled={disabledItem && value === 'center'}
            value={value}
          >
            {icons ? <Icon aria-hidden="true" /> : null}
            {showText ? label : null}
          </ToggleGroupItem>
        </Fragment>
      ))}
    </ToggleGroup>
  )
}

export const ToggleGroupBeforeNeighbour = (props: ToggleGroupProps) => (
  <div className="flex items-center gap-3">
    <ComposedToggleGroup {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const ItemWithItsOwnSize = (props: ToggleGroupProps) => (
  <ToggleGroup {...props}>
    <ToggleGroupItem value="left">Left</ToggleGroupItem>
    <ToggleGroupItem size="lg" value="center">
      Center
    </ToggleGroupItem>
  </ToggleGroup>
)

const formattingMarks = [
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

export const FormattingToolbar = (props: ToggleGroupProps) => (
  <ToggleGroup {...props}>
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
