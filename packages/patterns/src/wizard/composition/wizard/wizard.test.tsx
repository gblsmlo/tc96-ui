import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import type { WizardStep } from '../../core'
import { WizardFooter, WizardNext, WizardPrevious } from '../wizard-footer'
import { Wizard } from './wizard'

const steps: WizardStep[] = [
  {
    description: 'Pick a type',
    icon: <svg data-testid="type-icon" />,
    title: 'Type',
    value: 'type',
  },
  { title: 'Details', value: 'details' },
  { disabled: true, title: 'Review', value: 'review' },
]

const draw = (value: string, nextDisabled = false) =>
  new JSDOM(
    renderToString(
      <Wizard
        label="Steps"
        onValueChange={() => undefined}
        steps={steps}
        value={value}
      >
        <WizardFooter>
          <WizardPrevious>Previous</WizardPrevious>
          <WizardNext disabled={nextDisabled}>Next</WizardNext>
        </WizardFooter>
      </Wizard>,
    ),
  ).window.document.body

const stepsIn = (body: HTMLElement) => [
  ...body.querySelectorAll('nav[aria-label="Steps"] > ol > li'),
]

const indicatorsIn = (body: HTMLElement) =>
  stepsIn(body).map((step) =>
    step.querySelector('[data-slot="wizard-step-indicator"]'),
  )

const panelNameIn = (body: HTMLElement) => {
  const id = body.querySelector('section')?.getAttribute('aria-labelledby')
  return id ? body.ownerDocument.getElementById(id)?.textContent : null
}

const disabledButtonsIn = (body: HTMLElement) =>
  [...body.querySelectorAll('[data-slot="wizard-footer"] button')]
    .filter((button) => button.hasAttribute('disabled'))
    .map((button) => button.textContent)

describe('the steps', () => {
  test('are an ordered list in a named nav, with the current one announced', () => {
    const current = stepsIn(draw('details')).map((step) =>
      step.querySelector('button')?.getAttribute('aria-current'),
    )

    expect(current).toEqual([null, 'step', null])
  })

  test('without an icon show their number, and a check once complete', () => {
    const [type, details, review] = indicatorsIn(draw('details'))
    const [, complete] = indicatorsIn(draw('review'))

    expect(type?.querySelector('[data-testid="type-icon"]')).not.toBeNull()
    expect(details?.textContent).toBe('2')
    expect(review?.textContent).toBe('3')
    expect(complete?.textContent).toBe('')
    expect(complete?.querySelector('svg')).not.toBeNull()
  })

  test('have a decorative indicator', () => {
    for (const indicator of indicatorsIn(draw('details')))
      expect(indicator?.getAttribute('aria-hidden')).toBe('true')
  })
})

describe('the panel', () => {
  test('takes the name of the current step', () => {
    expect(panelNameIn(draw('details'))).toBe('Details')
  })

  test('has no name when the value is not a step', () => {
    expect(panelNameIn(draw('missing'))).toBeNull()
  })
})

describe('the buttons', () => {
  test('are disabled where there is no step to move to', () => {
    expect(disabledButtonsIn(draw('type'))).toEqual(['Previous'])
    expect(disabledButtonsIn(draw('details'))).toEqual([])
    expect(disabledButtonsIn(draw('review'))).toEqual(['Next'])
    expect(disabledButtonsIn(draw('missing'))).toEqual(['Previous', 'Next'])
  })

  test('keep the disabled of the consumer', () => {
    expect(disabledButtonsIn(draw('details', true))).toEqual(['Next'])
  })
})
