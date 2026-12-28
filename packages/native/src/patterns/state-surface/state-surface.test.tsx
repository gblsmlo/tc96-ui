import { describe, expect, test } from '@jest/globals'
import {
  stateSurfaceKindNames,
  stateSurfaceKindRoles,
} from '@tc96/core/contracts/state-surface'
import { render, screen } from '@testing-library/react-native'
import { StateSurface } from './state-surface'
import { stateSurfaceArgs } from './state-surface-fixtures'

describe('StateSurface', () => {
  test('takes its role from the kind', async () => {
    for (const kind of stateSurfaceKindNames) {
      const { unmount } = await render(
        <StateSurface {...stateSurfaceArgs} kind={kind} />,
      )
      const message = screen.getByRole(stateSurfaceKindRoles[kind])
      expect(message).toHaveTextContent(/No tasks yet/)
      await unmount()
    }
  })

  test('keeps the actions out of the message', async () => {
    await render(<StateSurface {...stateSurfaceArgs} />)
    expect(screen.getByRole('button', { name: 'Add a task' })).toBeTruthy()
    expect(screen.getByRole('status')).not.toHaveTextContent(/Add a task/)
  })
})
