import * as React from 'react'
import { View } from 'react-native'

/** The children in a column, with a line between them: React Native has no `divide-y`. */
export function Divided({
  children,
}: {
  children?: React.ReactNode
}): React.ReactNode {
  return React.Children.toArray(children).map((child, index) => (
    <View
      className={index > 0 ? 'border-border border-t' : undefined}
      key={React.isValidElement(child) ? child.key : index}
    >
      {child}
    </View>
  ))
}
