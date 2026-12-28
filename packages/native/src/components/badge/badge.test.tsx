import { describe, expect, test } from '@jest/globals'
import { badgeSizeNames, badgeVariantNames } from '@tc96/core/contracts/badge'
import { render, screen } from '@testing-library/react-native'
import { Badge, badgeVariants } from './badge'

describe('Badge', () => {
  test('gives its label the color of the variant', async () => {
    await render(<Badge variant="secondary">Active</Badge>)
    expect(screen.getByText('Active').props.className).toContain(
      'text-secondary-foreground',
    )
  })

  test('styles every name of the contract differently', () => {
    const variants = badgeVariantNames.map((variant) =>
      badgeVariants({ variant }),
    )
    expect(new Set(variants).size).toBe(badgeVariantNames.length)
    const sizes = badgeSizeNames.map((size) => badgeVariants({ size }))
    expect(new Set(sizes).size).toBe(badgeSizeNames.length)
  })
})
