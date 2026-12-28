import { describe, expect, test } from '@jest/globals'
import { statusBadgeStatusNames } from '@tc96/core/contracts/status-badge'
import { render, screen } from '@testing-library/react-native'
import { StatusBadge } from './status-badge'

describe('StatusBadge', () => {
  test('gives every status of the contract its own look', async () => {
    const looks = new Set<string>()
    for (const status of statusBadgeStatusNames) {
      const { unmount } = await render(
        <StatusBadge status={status} testID="badge">
          Name
        </StatusBadge>,
      )
      expect(screen.getByText('Name')).toBeTruthy()
      looks.add(screen.getByTestId('badge').props.className)
      await unmount()
    }
    expect(looks.size).toBe(statusBadgeStatusNames.length)
  })

  test('gives the color of the status to the name', async () => {
    await render(<StatusBadge status="error">Failed</StatusBadge>)
    expect(screen.getByText('Failed').props.className).toContain(
      '--color-destructive-foreground',
    )
  })
})
