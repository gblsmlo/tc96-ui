import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { SearchInput } from './search-input'
import { searchInputArgs } from './search-input-fixtures'

const field = () => screen.getByLabelText('Search songs')

describe('SearchInput', () => {
  test('is a search field that reports what the person types and sends', async () => {
    const onChangeText = jest.fn()
    const onSubmitEditing = jest.fn()
    await render(
      <SearchInput
        {...searchInputArgs}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
      />,
    )
    expect(field().props.accessibilityRole).toBe('search')
    await fireEvent.changeText(field(), 'chorus')
    await fireEvent(field(), 'submitEditing')
    expect(onChangeText).toHaveBeenCalledWith('chorus')
    expect(onSubmitEditing).toHaveBeenCalledTimes(1)
  })

  test('outline drops the background', async () => {
    await render(<SearchInput {...searchInputArgs} variant="outline" />)
    const classes = field().props.className.split(' ')
    expect(classes).toContain('bg-transparent')
    expect(classes).not.toContain('bg-background')
  })
})
