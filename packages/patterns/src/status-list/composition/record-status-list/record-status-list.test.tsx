import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { recordStatuses } from '../../core'
import { RecordStatusItem } from '../record-status-item'
import { RecordStatusList } from './record-status-list'

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

describe('RecordStatusList', () => {
  test('is a named list whose items carry their status', () => {
    const body = draw(
      <RecordStatusList label="Sources">
        {recordStatuses.map((status) => (
          <RecordStatusItem key={status} status={status} title={status} />
        ))}
      </RecordStatusList>,
    )
    const items = [...body.querySelectorAll('ul[aria-label="Sources"] > li')]

    expect(items.map((item) => item.getAttribute('data-status'))).toEqual([
      ...recordStatuses,
    ])
  })

  test('the icons are decorative and nothing is announced at first', () => {
    const body = draw(
      <RecordStatusList label="Sources">
        <RecordStatusItem
          announcement="The registry failed"
          status="failed"
          title="Registry"
        />
      </RecordStatusList>,
    )

    expect(
      body
        .querySelector('[data-slot="record-status-item-icon"]')
        ?.getAttribute('aria-hidden'),
    ).toBe('true')
    expect(body.querySelector('[aria-live="polite"]')?.textContent).toBe('')
  })

  test('an item outside a list throws', () => {
    expect(() =>
      draw(<RecordStatusItem status="done" title="Registry" />),
    ).toThrow('RecordStatusItem must be rendered inside RecordStatusList')
  })
})
