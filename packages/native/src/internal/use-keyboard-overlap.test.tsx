import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { act, renderHook } from '@testing-library/react-native'
import { Keyboard, type View } from 'react-native'
import { useKeyboardOverlap } from './use-keyboard-overlap'

type Listener = (event: { endCoordinates: { screenY: number } }) => void

const viewAt = (y: number, height: number) => ({
  current: {
    measureInWindow: (
      measured: (x: number, y: number, width: number, height: number) => void,
    ) => measured(0, y, 340, height),
  } as unknown as React.ComponentRef<typeof View>,
})

afterEach(() => {
  jest.restoreAllMocks()
})

describe('useKeyboardOverlap', () => {
  test('is what the keyboard covers of the view, wherever the view starts', async () => {
    const listeners = new Map<string, Listener>()
    jest.spyOn(Keyboard, 'scheduleLayoutAnimation').mockImplementation(() => {})
    jest.spyOn(Keyboard, 'addListener').mockImplementation(((
      name: string,
      listener: Listener,
    ) => {
      listeners.set(name, listener)
      return { remove: () => listeners.delete(name) }
    }) as unknown as typeof Keyboard.addListener)
    const emit = (name: string, screenY: number) =>
      act(() => listeners.get(name)?.({ endCoordinates: { screenY } }))

    const view = viewAt(100, 700)
    const { result, unmount } = await renderHook(() => useKeyboardOverlap(view))
    expect(result.current).toBe(0)
    await emit('keyboardWillShow', 500)
    expect(result.current).toBe(300)
    await emit('keyboardWillShow', 900)
    expect(result.current).toBe(0)
    await emit('keyboardWillShow', 500)
    await emit('keyboardWillHide', 900)
    expect(result.current).toBe(0)
    await unmount()
    expect(listeners.size).toBe(0)
  })
})
