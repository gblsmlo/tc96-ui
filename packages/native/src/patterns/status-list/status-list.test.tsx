import { beforeEach, describe, expect, jest, test } from '@jest/globals'
import { recordStatusPartNames } from '@tc96/core/contracts/status-list'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { AccessibilityInfo } from 'react-native'
import { Button } from '../../components/button'
import * as statusList from './status-list'

const { RecordStatusItem, RecordStatusList } = statusList
const announce = jest.mocked(AccessibilityInfo.announceForAccessibility)

beforeEach(() => {
  announce.mockClear()
})

describe('RecordStatusList', () => {
  test('exports every part of the contract', () => {
    for (const name of recordStatusPartNames)
      expect(statusList[name]).toBeInstanceOf(Function)
  })

  test('announces a change of status, not the first one nor a new detail', async () => {
    const row = (status: 'done' | 'running', detail: string) => (
      <RecordStatusList label="Songs">
        <RecordStatusItem
          announcement={`Song ${status}`}
          detail={detail}
          status={status}
          title="Song"
        />
      </RecordStatusList>
    )
    const { rerender } = await render(row('running', '1 s'))
    await rerender(row('running', '2 s'))
    expect(announce).not.toHaveBeenCalled()
    await rerender(row('done', '3 s'))
    expect(announce.mock.calls).toEqual([['Song done']])
  })

  test('keeps the action of a row within reach', async () => {
    const onPress = jest.fn()
    await render(
      <RecordStatusList label="Songs">
        <RecordStatusItem
          action={<Button onPress={onPress}>Try again</Button>}
          status="failed"
          title="Song"
        />
      </RecordStatusList>,
    )
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
