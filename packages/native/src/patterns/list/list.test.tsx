import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Button } from '../../components/button'
import { List } from './list'
import { listArgs } from './list-fixtures'

describe('List', () => {
  test('is one button with onPress', async () => {
    const onPress = jest.fn()
    await render(<List {...listArgs} onPress={onPress} />)
    const row = screen.getByRole('button')
    expect(row).toHaveTextContent(/Learn the chorus.*Added yesterday/)
    await fireEvent.press(row)
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  test('disabled ignores presses', async () => {
    const onPress = jest.fn()
    await render(<List {...listArgs} disabled onPress={onPress} />)
    await fireEvent.press(screen.getByRole('button', { disabled: true }))
    expect(onPress).not.toHaveBeenCalled()
  })

  test('without onPress only its actions are buttons', async () => {
    const onPress = jest.fn()
    await render(
      <List {...listArgs} actions={<Button onPress={onPress}>Open</Button>} />,
    )
    await fireEvent.press(screen.getByRole('button'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  test('can be a link', async () => {
    await render(<List {...listArgs} onPress={() => {}} role="link" />)
    expect(screen.getByRole('link')).toBeTruthy()
  })
})
