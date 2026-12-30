import { afterEach, describe, expect, mock, test } from 'bun:test'
import { copyToClipboard } from './clipboard'

const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

const withClipboard = (clipboard: unknown) =>
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: clipboard,
  })

afterEach(() => {
  if (original) Object.defineProperty(navigator, 'clipboard', original)
  else Reflect.deleteProperty(navigator, 'clipboard')
  Reflect.deleteProperty(globalThis, 'ClipboardItem')
})

describe('@helpers copyToClipboard', () => {
  test('writes a text at once', async () => {
    const writeText = mock(() => Promise.resolve())
    withClipboard({ writeText })
    await copyToClipboard('123')
    expect(writeText).toHaveBeenCalledWith('123')
  })

  test('hands a text that still loads over inside the click', async () => {
    const write = mock((_: { items: Record<string, Promise<Blob>> }[]) =>
      Promise.resolve(),
    )
    withClipboard({ write })
    Object.assign(globalThis, {
      ClipboardItem: class {
        constructor(readonly items: unknown) {}
      },
    })
    const { promise, resolve } = Promise.withResolvers<string>()
    const copied = copyToClipboard(promise)
    expect(write).toHaveBeenCalledTimes(1)

    resolve('123')
    await copied
    const blob = await write.mock.calls[0]?.[0][0]?.items['text/plain']
    expect(await blob?.text()).toBe('123')
  })

  test('waits for the text where the browser takes no promise', async () => {
    const writeText = mock(() => Promise.resolve())
    withClipboard({ writeText })
    await copyToClipboard(Promise.resolve('123'))
    expect(writeText).toHaveBeenCalledWith('123')
  })

  test('copies nothing without a clipboard', () => {
    withClipboard(undefined)
    expect(copyToClipboard('123')).toBeUndefined()
  })
})
