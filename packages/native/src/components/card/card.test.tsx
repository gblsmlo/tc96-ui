import { describe, expect, test } from '@jest/globals'
import { cardPartNames } from '@tc96/core/contracts/card'
import { render, screen } from '@testing-library/react-native'
import * as card from './card'

const { Card, CardAction, CardDescription, CardFooter } = card
const { CardHeader, CardPanel, CardTitle } = card

const paddings = (testID: string) =>
  screen
    .getByTestId(testID)
    .props.className.split(' ')
    .filter((name: string) => /^p[tb]?-/.test(name))

describe('Card', () => {
  test('exports every part of the contract', () => {
    for (const name of cardPartNames)
      expect(card[name]).toBeInstanceOf(Function)
  })

  test('drops the padding between the panel and its neighbours', async () => {
    await render(
      <Card>
        <CardHeader testID="header" />
        <CardPanel testID="panel" />
        <CardFooter testID="footer" />
      </Card>,
    )
    expect(paddings('header')).toEqual(['p-6', 'pb-4'])
    expect(paddings('panel')).toEqual(['p-6', 'pt-0', 'pb-0'])
    expect(paddings('footer')).toEqual(['p-6', 'pt-4'])
  })

  test('keeps the padding of the panel beside a border', async () => {
    await render(
      <Card>
        <CardHeader className="border-b" />
        <CardPanel testID="panel" />
        <CardFooter className="border-t" />
      </Card>,
    )
    expect(paddings('panel')).toEqual(['p-6'])
  })

  test('a nested card does not follow the parts of the outer one', async () => {
    await render(
      <Card>
        <CardHeader />
        <CardPanel>
          <Card>
            <CardPanel testID="inner" />
          </Card>
        </CardPanel>
      </Card>,
    )
    expect(paddings('inner')).toEqual(['p-6'])
  })

  test('puts the action outside the column of the title', async () => {
    await render(
      <CardHeader testID="header">
        <CardTitle>Title</CardTitle>
        <CardAction testID="action" />
        <CardDescription>Description</CardDescription>
      </CardHeader>,
    )
    const [column, action] = screen.getByTestId('header').children
    expect(action).toBe(screen.getByTestId('action'))
    expect(column).toBe(screen.getByText('Title').parent)
    expect(column).toBe(screen.getByText('Description').parent)
  })

  test('announces the title as a heading only when asked', async () => {
    await render(
      <>
        <CardTitle>Plain</CardTitle>
        <CardTitle role="heading">Heading</CardTitle>
      </>,
    )
    expect(screen.getAllByRole('heading')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Heading' })).toBeTruthy()
  })
})
