import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { AttachmentsProperty } = await import('./attachments-property')
const { AttachmentProperty } = await import('./attachment-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined

test('names the group and each link', () => {
  const view = draw(
    <AttachmentsProperty ariaLabel="Files">
      <AttachmentProperty href="#contract" label="Contract.pdf" />
    </AttachmentsProperty>,
  )

  const group = within(view.getByRole('group', { name: 'Files' }))
  expect(
    group.getByRole('link', { name: 'Contract.pdf' }).getAttribute('href'),
  ).toBe('#contract')
  expect(view.queryByRole('button')).toBeNull()
})

test('only the download action marks the link as a download', () => {
  const view = draw(
    <AttachmentsProperty>
      <AttachmentProperty action="download" href="#a" label="Proposal.pdf" />
      <AttachmentProperty href="#b" label="Recording" />
    </AttachmentsProperty>,
  )

  expect(
    view.getAllByRole('link').map((link) => link.hasAttribute('download')),
  ).toEqual([true, false])
})

test('each remove button takes its own name', () => {
  const view = draw(
    <AttachmentsProperty>
      <AttachmentProperty
        href="#a"
        label="Contract.pdf"
        onRemove={ignore}
        removeLabel="Remove Contract.pdf"
      />
      <AttachmentProperty href="#b" label="Minutes.pdf" onRemove={ignore} />
    </AttachmentsProperty>,
  )

  expect(
    view
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-label')),
  ).toEqual(['Remove Contract.pdf', 'Remove attachment'])
})

test('a typed attachment draws the icon of its type', () => {
  const types = ['pdf', 'doc', 'audio', 'link'] as const
  const { container } = render(
    <AttachmentsProperty>
      {types.map((type) => (
        <AttachmentProperty href="#a" key={type} label={type} type={type} />
      ))}
      <AttachmentProperty href="#b" label="untyped" />
    </AttachmentsProperty>,
  )

  expect(
    [...container.querySelectorAll('[data-slot="attachment-type-icon"]')].map(
      (icon) => icon.getAttribute('data-attachment-type'),
    ),
  ).toEqual([...types])
})

test('the add button writes its label only while there is no attachment', () => {
  const action = { label: 'Attach file', onSelect: ignore }
  const empty = draw(<AttachmentsProperty action={action} />)
  const alone = empty.getByRole('button', { name: 'Attach file' })
  expect(alone.textContent).toBe('Attach file')
  expect(alone.hasAttribute('data-empty')).toBe(false)
  cleanup()

  const filled = draw(
    <AttachmentsProperty action={action}>
      <AttachmentProperty href="#a" label="Contract.pdf" />
    </AttachmentsProperty>,
  )
  expect(filled.getByRole('button', { name: 'Attach file' }).textContent).toBe(
    '',
  )
})

test('a disabled add action disables its button', () => {
  const view = draw(
    <AttachmentsProperty
      action={{ disabled: true, label: 'Attach file', onSelect: ignore }}
    />,
  )

  expect(view.getByRole('button').hasAttribute('disabled')).toBe(true)
})
