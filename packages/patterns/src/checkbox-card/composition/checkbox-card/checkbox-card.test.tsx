import { expect, test } from 'bun:test'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { CheckboxCard } = await import('./checkbox-card')

const drawCard = (description?: string) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <CheckboxCard description={description} title="Email" />,
  )
  const checkbox = root.querySelector('[role="checkbox"]')
  if (!checkbox) throw new Error('The card did not draw the checkbox.')
  const textOf = (attribute: string) =>
    root.querySelector(`[id="${checkbox.getAttribute(attribute)}"]`)
      ?.textContent
  return { checkbox, root, textOf }
}

test('the title names the checkbox and the description describes it', () => {
  const { textOf } = drawCard('A message to your inbox')

  expect(textOf('aria-labelledby')).toBe('Email')
  expect(textOf('aria-describedby')).toBe('A message to your inbox')
})

test('without a description the checkbox points to none', () => {
  const { checkbox, root } = drawCard()

  expect(checkbox.hasAttribute('aria-describedby')).toBe(false)
  expect(
    root.querySelector('[data-slot="checkbox-card-description"]'),
  ).toBeNull()
})
