import { describe, expect, test } from '@jest/globals'
import { emptyPartNames } from '@tc96/core/contracts/empty'
import { render, screen } from '@testing-library/react-native'
import { Text } from '../text'
import * as empty from './empty'

const { EmptyMedia, EmptyTitle } = empty

describe('Empty', () => {
  test('exports every part of the contract', () => {
    for (const name of emptyPartNames)
      expect(empty[name]).toBeInstanceOf(Function)
  })

  test('only the icon variant draws the tiles behind the media', async () => {
    await render(
      <>
        <EmptyMedia testID="bare">
          <Text>+</Text>
        </EmptyMedia>
        <EmptyMedia testID="icon" variant="icon">
          <Text>+</Text>
        </EmptyMedia>
      </>,
    )
    expect(screen.getByTestId('bare').children).toHaveLength(1)
    expect(screen.getByTestId('icon').children).toHaveLength(3)
  })

  test('announces the title as a heading only when asked', async () => {
    await render(
      <>
        <EmptyTitle>Plain</EmptyTitle>
        <EmptyTitle role="heading">Heading</EmptyTitle>
      </>,
    )
    expect(screen.getAllByRole('heading')).toHaveLength(1)
  })
})
