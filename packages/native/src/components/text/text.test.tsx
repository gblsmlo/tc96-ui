import { describe, expect, test } from '@jest/globals'
import { textSizeNames, textWeightNames } from '@tc96/core/contracts/text'
import { render, screen } from '@testing-library/react-native'
import { Text, textVariants } from './text'

describe('Text', () => {
  test('is body text in the theme foreground by default', async () => {
    await render(<Text>Report</Text>)
    expect(screen.getByText('Report').props.className).toBe(
      'text-foreground text-base font-normal',
    )
  })

  test('truncate keeps one line', async () => {
    await render(<Text truncate>Report</Text>)
    expect(screen.getByText('Report').props.numberOfLines).toBe(1)
  })

  test('keeps the line limit of the caller without truncate', async () => {
    await render(<Text numberOfLines={3}>Report</Text>)
    expect(screen.getByText('Report').props.numberOfLines).toBe(3)
  })

  test('inherits the theme foreground outside a control', async () => {
    await render(<Text foreground="inherit">Report</Text>)
    expect(screen.getByText('Report').props.className).toContain(
      'text-foreground',
    )
  })

  test('className wins over the props', async () => {
    await render(
      <Text className="text-primary" foreground="muted">
        Report
      </Text>,
    )
    const { className } = screen.getByText('Report').props
    expect(className).toContain('text-primary')
    expect(className).not.toContain('text-muted-foreground')
  })

  test('is announced as a heading when it has the role', async () => {
    await render(<Text role="heading">Report</Text>)
    expect(screen.getByRole('heading', { name: 'Report' })).toBeTruthy()
  })

  test('styles every size and weight of the contract differently', () => {
    const sizes = textSizeNames.map((size) => textVariants({ size }))
    const weights = textWeightNames.map((weight) => textVariants({ weight }))
    expect(new Set(sizes).size).toBe(textSizeNames.length)
    expect(new Set(weights).size).toBe(textWeightNames.length)
  })
})
