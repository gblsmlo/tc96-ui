import { Button, type ButtonProps } from '@tc96/primitives/button'
import {
  Tooltip,
  TooltipPopup,
  type TooltipPopupProps,
  TooltipTrigger,
} from '@tc96/primitives/tooltip'
import type { ReactElement } from 'react'

export interface IconButtonProps extends Omit<ButtonProps, 'aria-label'> {
  /** Accessible name, and the text of the tooltip without `tooltip`. */
  label: string
  /** Text of the tooltip when it is shorter than the name. */
  tooltip?: string
  tooltipSide?: TooltipPopupProps['side']
}

/** A button that shows no text, so its name is also a tooltip. */
export function IconButton({
  children,
  label,
  tooltip = label,
  tooltipSide,
  ...props
}: Readonly<IconButtonProps>): ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button size="icon-sm" variant="ghost" {...props} aria-label={label}>
            {children}
          </Button>
        }
      />
      <TooltipPopup side={tooltipSide}>{tooltip}</TooltipPopup>
    </Tooltip>
  )
}
