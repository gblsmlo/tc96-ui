import { afterEach, expect, test } from 'bun:test'
import { type ReactElement, useState } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PhoneInput } = await import('./phone-input')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const phone = {
  ariaLabel: 'Phone',
  labels: { country: 'Country' },
  onValueChange: () => undefined,
  value: '+5511987654321',
}

const drawPhone = (element: ReactElement) => {
  const view = draw(element)
  return {
    country: view.getByRole('combobox', { name: /^Country: / }),
    number: view.getByRole<HTMLInputElement>('textbox', { name: 'Phone' }),
  }
}

test('shows a saved number in the format of its country', () => {
  expect(drawPhone(<PhoneInput {...phone} />).number.value).toBe(
    '(11) 98765-4321',
  )
})

test('the number says the country, before the default one', () => {
  const { country, number } = drawPhone(
    <PhoneInput {...phone} defaultCountry="BR" value="+351912345678" />,
  )
  expect(country.getAttribute('aria-label')).toBe('Country: Portugal')
  expect(number.value).toBe('912 345 678')
  cleanup()

  expect(
    drawPhone(
      <PhoneInput {...phone} defaultCountry="PT" value={null} />,
    ).country.getAttribute('aria-label'),
  ).toBe('Country: Portugal')
})

test('invalid marks only the number', () => {
  const { country, number } = drawPhone(<PhoneInput {...phone} invalid />)

  expect(number.getAttribute('aria-invalid')).toBe('true')
  expect(country.hasAttribute('aria-invalid')).toBe(false)
})

test('read only and disabled block the number and the country', () => {
  const readOnly = drawPhone(<PhoneInput {...phone} readOnly />)
  expect(readOnly.number.readOnly).toBe(true)
  expect(readOnly.country.hasAttribute('disabled')).toBe(true)
  cleanup()

  const disabled = drawPhone(<PhoneInput {...phone} disabled />)
  expect(disabled.number.disabled).toBe(true)
  expect(disabled.country.hasAttribute('disabled')).toBe(true)
})

test('a number typed with no pause between the keys keeps every digit', async () => {
  const typed: (string | null)[] = []
  function Controlled() {
    const [value, setValue] = useState<string | null>(null)
    return (
      <PhoneInput
        {...phone}
        onValueChange={(next) => {
          typed.push(next)
          setValue(next)
        }}
        value={value}
      />
    )
  }
  const { number } = drawPhone(<Controlled />)
  const setText = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value',
  )?.set
  const settled = () => new Promise((resolve) => setTimeout(resolve, 20))

  // Outside `act`, React renders on its own schedule: only microtasks run between two keys.
  const environment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  const inAct = environment.IS_REACT_ACT_ENVIRONMENT
  environment.IS_REACT_ACT_ENVIRONMENT = false
  try {
    for (const digit of '11987654321') {
      setText?.call(number, `${number.value}${digit}`)
      number.dispatchEvent(new window.Event('input', { bubbles: true }))
      await Promise.resolve()
    }
    await settled()
  } finally {
    environment.IS_REACT_ACT_ENVIRONMENT = inAct
  }

  expect(number.value).toBe('(11) 98765-4321')
  expect(typed.at(-1)).toBe('+5511987654321')
})
