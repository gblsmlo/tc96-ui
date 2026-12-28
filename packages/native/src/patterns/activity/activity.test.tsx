import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react-native'
import { ActivityGroup, ActivityItem, ActivitySentence } from './activity'
import { Feed } from './activity-fixtures'

const rails = () =>
  screen.container.queryAll((node) =>
    String(node.props.className ?? '').includes('w-px'),
  )

describe('Activity', () => {
  test('a sentence reads as one text and leaves out what it has not', async () => {
    await render(<ActivitySentence actor="Ana" time="18:02" verb="left" />)
    expect(screen.getByText('Ana left · 18:02')).toBeTruthy()
  })

  test('a day has a heading, and its answers stay inside the comment', async () => {
    await render(<Feed />)
    expect(screen.getByRole('heading', { name: 'Today' })).toBeTruthy()
    expect(screen.getByText('I will send it today.')).toBeTruthy()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  test('a card puts the action in the header of the comment', async () => {
    await render(<Feed variant="card" />)
    expect(screen.getByText('Ana Lima · 9:41')).toBeTruthy()
    expect(
      screen.getByRole('button', {
        name: 'More about the comment of Ana Lima',
      }),
    ).toBeTruthy()
  })

  test('a person with no photo shows the initials', async () => {
    await render(<ActivityItem person={{ label: 'Ana Lima' }} />)
    expect(screen.getByText('AL', { includeHiddenElements: true })).toBeTruthy()
  })

  test('the line joins every entry but the last', async () => {
    await render(
      <ActivityGroup>
        <ActivityItem />
        <ActivityItem />
        <ActivityItem />
      </ActivityGroup>,
    )
    expect(rails()).toHaveLength(2)
  })
})
