import {
  type ChatConversationContractProps,
  type ChatMessageContractProps,
  type ChatMessageContractSide,
  type ChatPartName,
  type ChatStatusBarContractProps,
  type ChatTypingIndicatorContractProps,
  chatPartNames,
} from '@tc96/core/contracts/chat'
import { expect, expectTypeOf, test } from 'bun:test'
import type { ComponentProps } from 'react'
import * as conversation from './index'

test('the web chat has the parts and the props of the contract', () => {
  const webParts: Record<ChatPartName, unknown> = conversation
  for (const part of chatPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<
    conversation.ChatMessageProps['side']
  >().toEqualTypeOf<ChatMessageContractSide>()
  expectTypeOf<ChatMessageContractProps>().toExtend<
    Omit<conversation.ChatMessageProps, 'children'>
  >()
  expectTypeOf<ChatConversationContractProps>().toExtend<
    Omit<conversation.ChatConversationProps, 'scroll'>
  >()
  expectTypeOf<ChatStatusBarContractProps>().toExtend<
    ComponentProps<typeof conversation.ChatStatusBar>
  >()
  expectTypeOf<ChatTypingIndicatorContractProps>().toExtend<
    ComponentProps<typeof conversation.ChatTypingIndicator>
  >()
})
