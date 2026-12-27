import { describe, expect, test } from '@jest/globals'
import { spinnerSizeNames } from '@tc96/core/contracts/spinner'
import { render, screen } from '@testing-library/react-native'
import { StyleSheet } from 'react-native'
import { Spinner } from './spinner'

describe('Spinner', () => {
  test('is announced as progress, named after the work', async () => {
    await render(<Spinner aria-label="Loading tasks" />)
    expect(
      screen.getByRole('progressbar', { name: 'Loading tasks' }),
    ).toBeTruthy()
  })

  test('is not announced when hidden', async () => {
    await render(<Spinner aria-hidden />)
    expect(screen.queryByRole('progressbar')).toBeNull()
  })

  test('draws the indicator at the size of its box', async () => {
    const boxes = { default: 24, lg: 32, sm: 16 }
    const indicators = { large: 36, small: 20 }
    for (const size of spinnerSizeNames) {
      const { unmount } = await render(
        <Spinner aria-label="Loading" size={size} />,
      )
      const box = screen.getByRole('progressbar')
      const indicator = box.children[0]
      if (!indicator || typeof indicator === 'string')
        throw new Error('The spinner drew no indicator')
      const style = StyleSheet.flatten(indicator.props.style)
      const drawn =
        indicators[indicator.props.size as keyof typeof indicators] ??
        style.width
      expect(box.props.className).toContain(`size-${boxes[size] / 4}`)
      expect(drawn * style.transform[0].scale).toBeCloseTo(boxes[size])
      await unmount()
    }
  })
})
