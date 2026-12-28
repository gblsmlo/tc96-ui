import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { FlatList, StyleSheet, View } from 'react-native'
import { ChatConversation } from './chat-conversation'
import { Conversation, messages } from './chat-fixtures'
import { ChatMessage } from './chat-message'

const list = () => screen.getByLabelText('Conversation with Ana')
const scrollTo = (y: number) =>
  fireEvent.scroll(list(), {
    nativeEvent: {
      contentOffset: { x: 0, y },
      contentSize: { height: 3000, width: 340 },
      layoutMeasurement: { height: 600, width: 340 },
    },
  })

afterEach(() => {
  jest.restoreAllMocks()
})

describe('ChatConversation', () => {
  test('starts at the newest message and draws only the ones near it', async () => {
    await render(<Conversation />)
    expect(screen.getByText('New messages')).toBeTruthy()
    expect(screen.queryByText('Yesterday')).toBeNull()
  })

  test('adds what the person sends', async () => {
    await render(<Conversation messages={messages.slice(0, 2)} />)
    await fireEvent.changeText(screen.getByLabelText('Message'), 'On my way')
    await fireEvent.press(screen.getByRole('button', { name: 'Send' }))
    expect(screen.getByText('On my way')).toBeTruthy()
  })

  test('away from the newest message, a button goes back to it', async () => {
    const scrollToOffset = jest
      .spyOn(FlatList.prototype, 'scrollToOffset')
      .mockImplementation(() => {})
    await render(<Conversation />)
    const jump = () =>
      screen.queryByRole('button', { name: 'Go to the latest' })
    expect(jump()).toBeNull()
    await scrollTo(200)
    await fireEvent.press(jump()!)
    expect(scrollToOffset).toHaveBeenCalledWith({ animated: true, offset: 0 })
    await scrollTo(0)
    expect(jump()).toBeNull()
  })

  test('keeps what a message draws in its order', async () => {
    await render(
      <ChatConversation
        jumpLabel="Latest"
        keyExtractor={(id) => id}
        label="Chat"
        messages={['a']}
        renderMessage={() => (
          <>
            <View testID="day" />
            <View testID="message" />
          </>
        )}
      />,
    )
    const row = screen.getByTestId('day').parent
    expect(row).toBe(screen.getByTestId('message').parent)
    expect(StyleSheet.flatten(row?.props.style)?.flexDirection).toBeUndefined()
  })

  test('gives each message the one before it', async () => {
    const seen: [string, string | undefined][] = []
    await render(
      <ChatConversation
        jumpLabel="Latest"
        keyExtractor={(id) => id}
        label="Chat"
        messages={['a', 'b']}
        renderMessage={(id, previous) => {
          seen.push([id, previous])
          return <View />
        }}
      />,
    )
    expect(seen).toContainEqual(['b', 'a'])
    expect(seen).toContainEqual(['a', undefined])
  })

  test('shows the empty state in place of the messages', async () => {
    await render(<Conversation messages={[]} />)
    expect(screen.getByText('No messages yet')).toBeTruthy()
    expect(screen.queryByLabelText('Conversation with Ana')).toBeNull()
  })
})

describe('ChatMessage', () => {
  test('is read as one text and answers a long press', async () => {
    const onLongPress = jest.fn()
    await render(
      <ChatMessage
        author="Ana"
        footer="9:41"
        onLongPress={onLongPress}
        side="incoming"
      >
        Hello
      </ChatMessage>,
    )
    await fireEvent(screen.getByText('Hello'), 'longPress')
    expect(onLongPress).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Ana')).toBeTruthy()
  })

  test('hides the author of an outgoing or a grouped message', async () => {
    await render(
      <>
        <ChatMessage author="Me" side="outgoing">
          One
        </ChatMessage>
        <ChatMessage author="Ana" grouped side="incoming">
          Two
        </ChatMessage>
      </>,
    )
    expect(screen.queryByText('Me')).toBeNull()
    expect(screen.queryByText('Ana')).toBeNull()
  })
})
