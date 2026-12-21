import { Button, type ButtonProps } from '@tc96/primitives/button'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import type { ReactElement } from 'react'

export interface FlowToolButtonProps extends Omit<
  ButtonProps,
  'aria-label' | 'render'
> {
  /** Accessible name and tooltip text of the icon button. */
  label: string
}

/** Outline icon button with a tooltip, used in the canvas controls and the page header. */
export function FlowToolButton({
  children,
  label,
  ...props
}: Readonly<FlowToolButtonProps>): ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            size="icon-sm"
            variant="outline"
            {...props}
          >
            {children}
          </Button>
        }
      />
      <TooltipPopup>{label}</TooltipPopup>
    </Tooltip>
  )
}
