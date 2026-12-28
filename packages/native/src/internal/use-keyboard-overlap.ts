import * as React from 'react'
import { Keyboard, Platform, type View } from 'react-native'

/**
 * How much of the bottom of a view the keyboard covers.
 * `KeyboardAvoidingView` measures the view inside its parent, so under a header it is wrong by the height of the header.
 */
export function useKeyboardOverlap(
  view: React.RefObject<React.ComponentRef<typeof View> | null>,
): number {
  const [overlap, setOverlap] = React.useState(0)

  React.useEffect(() => {
    const ios = Platform.OS === 'ios'
    const shown = Keyboard.addListener(
      ios ? 'keyboardWillShow' : 'keyboardDidShow',
      (event) =>
        view.current?.measureInWindow((_x, y, _width, height) => {
          if (ios) Keyboard.scheduleLayoutAnimation(event)
          setOverlap(Math.max(0, y + height - event.endCoordinates.screenY))
        }),
    )
    const hidden = Keyboard.addListener(
      ios ? 'keyboardWillHide' : 'keyboardDidHide',
      (event) => {
        if (ios) Keyboard.scheduleLayoutAnimation(event)
        setOverlap(0)
      },
    )
    return () => {
      shown.remove()
      hidden.remove()
    }
  }, [view])

  return overlap
}
