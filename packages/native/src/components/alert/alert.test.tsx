import { describe, expect, jest, test } from '@jest/globals'
import { alertPartNames, alertVariantNames } from '@tc96/core/contracts/alert'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { View } from 'react-native'
import { Button } from '../button'
import * as alert from './alert'

const { Alert, AlertAction, AlertDescription, AlertTitle } = alert

describe('Alert', () => {
  test('exports every part of the contract', () => {
    for (const name of alertPartNames)
      expect(alert[name]).toBeInstanceOf(Function)
  })

  test('reads the title and the description as one message, without the actions', async () => {
    const onPress = jest.fn()
    await render(
      <Alert testID="alert">
        <View testID="icon" />
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>Delete old files.</AlertDescription>
        <AlertAction>
          <Button onPress={onPress}>Upgrade</Button>
        </AlertAction>
      </Alert>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Storage almost fullDelete old files.',
    )
    await fireEvent.press(screen.getByRole('button', { name: 'Upgrade' }))
    expect(onPress).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('alert').children[0]).toBe(
      screen.getByTestId('icon'),
    )
  })

  test('takes the status role', async () => {
    await render(
      <Alert role="status">
        <AlertTitle>Saved</AlertTitle>
      </Alert>,
    )
    expect(screen.getByRole('status')).toBeTruthy()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  test('styles every variant of the contract differently', () => {
    const classes = alertVariantNames.map((variant) =>
      alert.alertVariants({ variant }),
    )
    expect(new Set(classes).size).toBe(alertVariantNames.length)
  })
})
