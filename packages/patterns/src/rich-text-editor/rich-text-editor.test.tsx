import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { EditorTitle } from './editor-title'
import { RichTextEditor, type RichTextValue } from './rich-text-editor'

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const table = [
  {
    children: [
      {
        children: [
          { children: [{ children: [{ text: 'A1' }], type: 'p' }], type: 'td' },
        ],
        type: 'tr',
      },
    ],
    type: 'table',
  },
] as unknown as RichTextValue

const document = [
  { children: [{ text: 'Title' }], type: 'h2' },
  { children: [{ text: 'Section' }], type: 'h3' },
  {
    children: [
      { bold: true, text: 'bold' },
      { italic: true, text: 'italic' },
      { text: 'underline', underline: true },
      { strikethrough: true, text: 'strike' },
      { code: true, text: 'code' },
      { highlight: true, text: 'highlight' },
    ],
    type: 'p',
  },
  { children: [{ text: 'Quote' }], type: 'blockquote' },
  {
    children: [
      {
        children: [
          { children: [{ text: 'First' }], type: 'lic' },
          {
            children: [
              {
                children: [{ children: [{ text: 'Nested' }], type: 'lic' }],
                type: 'li',
              },
            ],
            type: 'ol',
          },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
] as unknown as RichTextValue

describe('RichTextEditor', () => {
  test('draws each block and mark with its own element', () => {
    const body = draw(
      <RichTextEditor aria-label="Note" defaultValue={document} />,
    )
    const textOf = (selector: string) =>
      body.querySelector(selector)?.textContent?.trim()

    expect(textOf('h2')).toBe('Title')
    expect(textOf('h3')).toBe('Section')
    expect(textOf('blockquote')).toBe('Quote')
    expect(textOf('ul > li > ol > li')).toBe('Nested')
    expect(textOf('strong')).toBe('bold')
    expect(textOf('em')).toBe('italic')
    expect(textOf('u')).toBe('underline')
    expect(textOf('s')).toBe('strike')
    expect(textOf('code')).toBe('code')
    expect(textOf('mark')).toBe('highlight')
  })

  test('read-only it is a document with no handle to resize a column', () => {
    const editable = draw(
      <RichTextEditor aria-label="Note" defaultValue={table} />,
    )
    const readOnly = draw(
      <RichTextEditor aria-label="Note" defaultValue={table} readOnly />,
    )

    expect(
      editable.querySelectorAll('[role="textbox"] [role="separator"]'),
    ).toHaveLength(1)
    expect(
      readOnly
        .querySelector('[role="document"]')
        ?.getAttribute('contenteditable'),
    ).toBe('false')
    expect(readOnly.querySelector('[role="separator"]')).toBeNull()
  })
})

describe('EditorTitle', () => {
  test('while empty the label names the heading and fills the field', () => {
    const body = draw(<EditorTitle emptyLabel="Untitled" />)

    expect(body.querySelector('h1')?.textContent).toBe('Untitled')
    expect(body.querySelector('textarea')?.getAttribute('placeholder')).toBe(
      'Untitled',
    )
  })

  test('the counter describes the field', () => {
    const body = draw(
      <EditorTitle
        counterFrom={5}
        defaultValue="Phrasal"
        emptyLabel="Untitled"
        max={80}
      />,
    )
    const id = body.querySelector('textarea')?.getAttribute('aria-describedby')

    expect(id && body.ownerDocument.getElementById(id)?.textContent).toBe(
      '7/80',
    )
  })
})
