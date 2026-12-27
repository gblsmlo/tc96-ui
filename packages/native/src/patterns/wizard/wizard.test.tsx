import { beforeEach, describe, expect, jest, test } from '@jest/globals'
import { wizardPartNames } from '@tc96/core/contracts/wizard'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { AccessibilityInfo } from 'react-native'
import * as wizard from './wizard'
import { SongWizard, wizardArgs } from './wizard-fixtures'

const { Wizard, WizardNext } = wizard
const focus = jest.mocked(AccessibilityInfo.sendAccessibilityEvent)
const button = (name: string) => screen.getByRole('button', { name })

beforeEach(() => {
  focus.mockClear()
})

describe('Wizard', () => {
  test('exports every part of the contract', () => {
    for (const name of wizardPartNames)
      expect(wizard[name]).toBeInstanceOf(Function)
  })

  test('moves one step at a time and takes the screen reader to the title', async () => {
    const onValueChange = jest.fn()
    await render(<SongWizard {...wizardArgs} onValueChange={onValueChange} />)
    expect(button('Back').props.accessibilityState.disabled).toBe(true)
    expect(focus).not.toHaveBeenCalled()
    await fireEvent.press(button('Next'))
    expect(screen.getByRole('heading')).toHaveTextContent(/Lyrics/)
    expect(focus).toHaveBeenCalledTimes(1)
    await fireEvent.press(button('Next'))
    await fireEvent.press(button('Back'))
    expect(onValueChange.mock.calls).toEqual([
      ['lyrics'],
      ['review'],
      ['lyrics'],
    ])
  })

  test('jumps from the bar, except to a disabled step', async () => {
    const onValueChange = jest.fn()
    const steps = wizardArgs.steps.map((step) => ({
      ...step,
      disabled: step.value === 'review',
    }))
    await render(
      <SongWizard
        {...wizardArgs}
        onValueChange={onValueChange}
        steps={steps}
      />,
    )
    await fireEvent.press(screen.getByRole('tab', { name: 'Review' }))
    await fireEvent.press(screen.getByRole('tab', { name: 'Song' }))
    expect(onValueChange).not.toHaveBeenCalled()
    await fireEvent.press(screen.getByRole('tab', { name: 'Lyrics' }))
    await fireEvent.press(button('Next'))
    expect(onValueChange.mock.calls).toEqual([['lyrics'], ['review']])
  })

  test('stays on the step while the caller keeps the value', async () => {
    await render(
      <Wizard {...wizardArgs}>
        <WizardNext>Next</WizardNext>
      </Wizard>,
    )
    await fireEvent.press(button('Next'))
    expect(screen.getByRole('heading')).toHaveTextContent(/Song/)
    expect(focus).not.toHaveBeenCalled()
  })
})
