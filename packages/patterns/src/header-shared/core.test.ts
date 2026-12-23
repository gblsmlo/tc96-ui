import { expect, test } from 'bun:test'
import { defaultHeaderLabels } from './core'

test('the notifications text agrees with the number of unread ones', () => {
  expect([0, 1, 2].map(defaultHeaderLabels.notificationsTrigger)).toEqual([
    'Notifications',
    'Notifications, 1 unread',
    'Notifications, 2 unread',
  ])
})
