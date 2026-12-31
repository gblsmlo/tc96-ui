import { CheckCircleIcon } from '@phosphor-icons/react'
import { onboarding1Labels } from '@tc96/locales/pt-BR/blocks/application/onboarding'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  WizardPrevious,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useEffect, useRef, useState } from 'react'
import preview from '../../../../.storybook/preview'
import { onboardingSteps } from './fixtures/onboarding-1.ts'

/** The first setup of an account, one step at a time. */
const meta = preview.meta({
  component: Wizard,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Onboarding',
})

/** For the setup of a new account: the steps beside the content of the current one, and a last screen that says it is done. */
export const Onboarding1 = meta.story({
  name: 'Onboarding1',
  render: function Render() {
    const [step, setStep] = useState('profile')
    const [completed, setCompleted] = useState(false)
    const successTitle = useRef<HTMLHeadingElement>(null)
    const position = onboardingSteps.findIndex((item) => item.id === step)
    const current = onboardingSteps[position]

    useEffect(() => {
      if (completed) successTitle.current?.focus()
    }, [completed])

    if (completed)
      return (
        <Stack
          align="center"
          className="py-6"
          gap="4"
          render={<section aria-label={onboarding1Labels.label} />}
        >
          <IconFrame shape="rounded" size="xl">
            <CheckCircleIcon aria-hidden="true" />
          </IconFrame>
          <Stack gap="1">
            <Text
              align="center"
              className="outline-none"
              family="heading"
              render={<h2 ref={successTitle} tabIndex={-1} />}
              size="xl"
              weight="semibold"
            >
              {onboarding1Labels.successTitle}
            </Text>
            <Text align="center" foreground="muted" render={<p />} size="sm">
              {onboarding1Labels.successDescription}
            </Text>
          </Stack>
          <Button size="sm">{onboarding1Labels.start}</Button>
        </Stack>
      )

    return (
      <section aria-label={onboarding1Labels.label}>
        <Wizard
          label={onboarding1Labels.steps}
          onValueChange={setStep}
          steps={onboardingSteps.map((item, index) => ({
            description: item.description,
            disabled: index > position,
            title: item.title,
            value: item.id,
          }))}
          value={step}
        >
          <Stack gap="1" render={<header />}>
            <Text foreground="muted" render={<p />} size="xs">
              {onboarding1Labels.stepOf(position + 1, onboardingSteps.length)}
            </Text>
            <Text family="heading" render={<h2 />} size="xl" weight="semibold">
              {current.title}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {current.description}
            </Text>
          </Stack>
          <Text render={<p />} size="sm">
            {current.content}
          </Text>
          <WizardFooter>
            <WizardPrevious className="me-auto" size="sm" variant="outline">
              {onboarding1Labels.back}
            </WizardPrevious>
            {position < onboardingSteps.length - 1 ? (
              <>
                <WizardNext size="sm" variant="ghost">
                  {onboarding1Labels.skip}
                </WizardNext>
                <WizardNext size="sm">{onboarding1Labels.next}</WizardNext>
              </>
            ) : (
              <>
                <Button
                  onClick={() => setCompleted(true)}
                  size="sm"
                  variant="ghost"
                >
                  {onboarding1Labels.skip}
                </Button>
                <Button onClick={() => setCompleted(true)} size="sm">
                  {onboarding1Labels.finish}
                </Button>
              </>
            )}
          </WizardFooter>
        </Wizard>
      </section>
    )
  },
})
