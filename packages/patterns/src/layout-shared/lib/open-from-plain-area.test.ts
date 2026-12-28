import { expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { openFromPlainArea } from './open-from-plain-area'

test('a click on plain content opens the row, and a control keeps it', () => {
  const { window } = new JSDOM(
    '<article><button data-open></button><div id="area"><span data-hover-reveal><b>ana@example.com</b><button>Copy</button></span></div></article>',
  )
  const previous = globalThis.Element
  globalThis.Element = window.Element
  try {
    const { document } = window
    const area = document.querySelector('#area') as HTMLElement
    let opened = 0
    document
      .querySelector('[data-open]')
      ?.addEventListener('click', () => (opened += 1))
    area.addEventListener('click', (event) =>
      openFromPlainArea(
        { ...event, currentTarget: area, target: event.target } as never,
        'article',
        '[data-open]',
      ),
    )

    area.querySelector('button')?.click()
    expect(opened).toBe(0)

    area.querySelector('b')?.click()
    expect(opened).toBe(1)
  } finally {
    globalThis.Element = previous
  }
})
