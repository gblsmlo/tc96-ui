import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Checklist } from './checklist'
import { Steps, steps } from './checklist-fixtures'

const field = () => screen.getByLabelText('Add a step')

describe('Checklist', () => {
  test('a press on the checkbox or on the title marks the item', async () => {
    await render(<Steps />)
    expect(screen.getByText('1/3')).toBeTruthy()
    await fireEvent.press(
      screen.getByRole('checkbox', { name: 'Learn the chorus' }),
    )
    await fireEvent.press(
      screen.getByText('Record the first take', {
        includeHiddenElements: true,
      }),
    )
    expect(screen.getByText('3/3')).toBeTruthy()
  })

  test('with onItemPress the title opens the item and does not mark it', async () => {
    const onItemPress = jest.fn()
    await render(<Steps onItemPress={onItemPress} />)
    await fireEvent.press(
      screen.getByRole('button', { name: /Learn the chorus/ }),
    )
    expect(onItemPress).toHaveBeenCalledWith(steps[1])
    expect(screen.getByText('1/3')).toBeTruthy()
  })

  test('the field adds an item with no space around it and clears', async () => {
    await render(<Steps />)
    await fireEvent.changeText(field(), '  Share it ')
    await fireEvent(field(), 'submitEditing')
    expect(screen.getByRole('checkbox', { name: 'Share it' })).toBeTruthy()
    expect(field()).toHaveDisplayValue('')
  })

  test('an empty text and a list that is creating add nothing', async () => {
    const onCreate = jest.fn()
    const list = (props: { creating?: boolean; newItemTitle: string }) => (
      <Checklist
        ariaLabel="Steps"
        items={steps}
        newItemPlaceholder="Add a step"
        onCreate={onCreate}
        onItemCompletionChange={() => {}}
        onNewItemTitleChange={() => {}}
        {...props}
      />
    )
    const { rerender } = await render(list({ newItemTitle: '  ' }))
    await fireEvent(field(), 'submitEditing')
    await rerender(list({ creating: true, newItemTitle: 'Share it' }))
    await fireEvent(field(), 'submitEditing')
    expect(onCreate).not.toHaveBeenCalled()
  })

  test('readOnly has no field and changes nothing', async () => {
    await render(<Steps readOnly />)
    expect(screen.queryByLabelText('Add a step')).toBeNull()
    await fireEvent.press(
      screen.getByRole('checkbox', { name: 'Learn the chorus' }),
    )
    expect(screen.getByText('1/3')).toBeTruthy()
  })
})
