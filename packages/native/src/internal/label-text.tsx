import * as React from 'react'
import { Text, type TextProps } from '../components/text/text'

/** The children of a control, with each string in a `Text` that takes the control's color. */
export function LabelText({ children, ...props }: TextProps): React.ReactNode {
  return React.Children.map(children, (child) =>
    typeof child === 'string' || typeof child === 'number' ? (
      <Text foreground="inherit" numberOfLines={1} weight="medium" {...props}>
        {child}
      </Text>
    ) : (
      child
    ),
  )
}
