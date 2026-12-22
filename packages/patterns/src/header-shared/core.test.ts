import { expect, test } from 'bun:test'
import { defaultHeaderLabels } from './core'

test('the notifications text agrees with the number of unread ones', () => {
  expect([0, 1, 2].map(defaultHeaderLabels.notificationsTrigger)).toEqual([
    'Notificações',
    'Notificações, 1 não lida',
    'Notificações, 2 não lidas',
  ])
})
