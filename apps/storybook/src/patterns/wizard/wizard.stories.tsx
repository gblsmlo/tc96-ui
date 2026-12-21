import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CreditCardIcon,
  FileTextIcon,
  RocketIcon,
  TagIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  WizardPrevious,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import {
  CampaignWizard,
  type CampaignWizardArgs,
  seedResumedCampaign,
} from './campaign-wizard.tsx'
import { DealWizard, type DealWizardArgs } from './coupon-wizard.tsx'
import { clearStoredCampaign } from './fixtures/campaign.tsx'
import { blackFridayDeal, type DealDraft, dealSteps } from './fixtures/deal.tsx'
import { WizardCanvas } from './wizard-canvas.tsx'
import {
  type WizardControls,
  wizardControlArgTypes,
} from './wizard-controls.ts'
import { behaviorSteps } from './wizard-data.tsx'
import {
  BehaviorFooter,
  CancelOnFirstStepWizard,
  ComposedWizard,
  JumpingWizard,
  StatefulWizard,
  type StatefulWizardProps,
  SubmitOnLastStepWizard,
} from './wizard-layouts.tsx'

const meta = {
  args: {
    descriptions: true,
    footer: true,
    icons: true,
    label: 'Etapas do cupom',
    lockedSteps: false,
    nextLabel: 'Próximo',
    previousLabel: 'Anterior',
    value: 'details',
  },
  argTypes: wizardControlArgTypes,
  component: metaComponent(Wizard),
  parameters: { layout: 'padded' },
  render: (args) => <ComposedWizard {...args} />,
  subcomponents: { WizardFooter, WizardNext, WizardPrevious },
  title: 'Patterns/Wizard',
} satisfies Meta<WizardControls>

export default meta

type Story = StoryObj<WizardControls>
type BehaviorStory = StoryObj<StatefulWizardProps>
type UsageStory = StoryObj

const behaviorArgs = () => ({
  children: <p>Conteúdo</p>,
  defaultValue: 'details',
  label: 'Etapas do cupom',
  onValueChange: fn(),
  steps: behaviorSteps,
})

const renderBehavior = (args: StatefulWizardProps) => (
  <StatefulWizard {...args} />
)

const defaultSteps = [
  {
    description: 'Escolha o tipo de cupom',
    icon: <TagIcon aria-hidden="true" />,
    title: 'Tipo do cupom',
    value: 'type',
  },
  {
    description: 'Informe os dados do cupom',
    icon: <FileTextIcon aria-hidden="true" />,
    title: 'Detalhes',
    value: 'details',
  },
  {
    description: 'Limites e ofertas',
    icon: <CreditCardIcon aria-hidden="true" />,
    title: 'Uso',
    value: 'usage',
  },
  {
    description: 'Lance o cupom',
    icon: <RocketIcon aria-hidden="true" />,
    title: 'Revisão',
    value: 'review',
  },
]

export const Default: Story = {
  decorators: [WizardCanvas],
  render: function Default() {
    const [current, setCurrent] = useState('details')
    const step = defaultSteps.find((item) => item.value === current)

    return (
      <Wizard
        label="Etapas do cupom"
        onValueChange={setCurrent}
        steps={defaultSteps}
        value={current}
      >
        <div className="flex min-h-40 flex-col gap-1">
          <h2 className="font-semibold text-lg">{step?.title}</h2>
          <p className="text-muted-foreground text-sm">{step?.description}</p>
        </div>
        <WizardFooter>
          <WizardPrevious>
            <ArrowLeftIcon aria-hidden="true" />
            Anterior
          </WizardPrevious>
          {current === 'review' ? (
            <Button>Criar cupom</Button>
          ) : (
            <WizardNext>
              Próximo
              <ArrowRightIcon aria-hidden="true" />
            </WizardNext>
          )}
        </WizardFooter>
      </Wizard>
    )
  },
}

export const FirstStep: Story = {
  decorators: [WizardCanvas],

  args: { value: 'type' },
}

export const LastStep: Story = {
  decorators: [WizardCanvas],

  args: { value: 'review' },
}

export const Numbered: Story = {
  decorators: [WizardCanvas],

  args: { icons: false },
}

export const WithoutDescriptions: Story = {
  decorators: [WizardCanvas],

  args: { descriptions: false },
}

export const LockedSteps: Story = {
  decorators: [WizardCanvas],

  args: { lockedSteps: true },
}

export const WithoutFooter: Story = {
  decorators: [WizardCanvas],

  args: { footer: false },
}

export const SubmitOnLastStep: Story = {
  decorators: [WizardCanvas],

  render: () => <SubmitOnLastStepWizard />,
}

export const CancelOnFirstStep: Story = {
  decorators: [WizardCanvas],

  render: () => <CancelOnFirstStepWizard />,
}

const couponArgs = () => ({
  deal: blackFridayDeal,
  defaultStep: 'type',
  onSubmit: fn((_deal: DealDraft) => {}),
})

const couponArgTypes = {
  deal: { control: false },
  defaultStep: {
    control: 'inline-radio',
    options: dealSteps.map((step) => step.value),
  },
} as const

const renderCoupon = (args: DealWizardArgs) => (
  <DealWizard key={args.defaultStep} {...args} />
)

export const Coupon: UsageStory = {
  args: couponArgs(),
  argTypes: couponArgTypes,
  render: (args) => renderCoupon(args as DealWizardArgs),
  parameters: {
    docs: {
      description: {
        story:
          'A four-step deal wizard after the Multi Step 2 block of shadcn studio: deal type (radio cards, discount and region), details, usage limits and a review that creates the deal. The story owns the step, the draft and the furthest step reached, as a consumer would: steps after it stay disabled in the nav, `WizardNext` cancels its move with `event.preventDefault()` while the title is empty, and the review swaps `WizardNext` for the submit button.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('region', { name: 'Tipo do cupom' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('radio', { name: 'Percentual' }),
    ).toBeChecked()
  },
}

export const CouponRequiredTitle: UsageStory = {
  argTypes: couponArgTypes,
  render: (args) => renderCoupon(args as DealWizardArgs),
  args: {
    ...couponArgs(),
    deal: { ...blackFridayDeal, title: '' },
    defaultStep: 'details',
  },
  name: 'Coupon, required title',
  parameters: {
    docs: {
      description: {
        story:
          '`WizardNext` runs the consumer `onClick` first; here it calls `event.preventDefault()` while the title is empty, shows the `FieldError` and focuses the field, so the wizard stays on `Detalhes`. Press `Próximo` with the title empty to see it.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Detalhes' })).toBeVisible()
    await expect(canvas.getByRole('textbox', { name: 'Título' })).toHaveValue(
      '',
    )
  },
}

export const CouponReachedStep: UsageStory = {
  argTypes: couponArgTypes,
  render: (args) => renderCoupon(args as DealWizardArgs),
  args: { ...couponArgs(), defaultStep: 'usage' },
  name: 'Coupon, reached step',
  parameters: {
    docs: {
      description: {
        story:
          'The nav reaches any step up to the furthest one visited: on `Uso`, the earlier steps are enabled and the later `Revisão` stays disabled until the user gets there.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Uso' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: /^Revisão/ }),
    ).toBeDisabled()
  },
}

const campaignArgs = () => ({
  onCancel: fn(),
  onDiscard: fn(),
  onSubmit: fn(),
})

export const NewCampaign: UsageStory = {
  args: campaignArgs(),
  render: (args) => <CampaignWizard {...(args as CampaignWizardArgs)} />,
  beforeEach: () => {
    if (import.meta.env.VITEST) clearStoredCampaign()
  },
  name: 'New campaign',
  parameters: {
    docs: {
      description: {
        story:
          'A campaign creation flow on the `Wizard` pattern, with the structure of the `Coupon` usage: the initial info (title, owner and planned period), the campaign data, the Meta ad campaign (accounts, objective, special category), an optional daily budget and a review with one inset `RecordGroup` per step, whose action edits it. The fields go one per row, and the objective is a `Select` with object values whose description truncates. The story owns the draft and saves it in `localStorage` while it differs from an empty one, so a reload resumes it at the same step; the trash button asks before discarding it. `WizardNext` cancels its move while the step is invalid and focuses the field, the nav reaches steps up to the furthest one visited, and on the review `Criar campanha` or ⌘/Ctrl + Enter creates the campaign. Fill a step and reload: the draft comes back from `localStorage` at the same step.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('region', { name: 'Informações iniciais' }),
    ).toBeVisible()
    await expect(canvas.getByRole('textbox', { name: 'Título' })).toBeVisible()
  },
}

export const ResumedCampaign: UsageStory = {
  args: campaignArgs(),
  render: (args) => <CampaignWizard {...(args as CampaignWizardArgs)} />,
  beforeEach: seedResumedCampaign,
  name: 'Resumed campaign',
  parameters: {
    docs: {
      description: {
        story:
          'A draft saved at the review comes back there. The pencil of a section jumps to its step and the panel takes focus, because the button that moved is gone; the nav returns to the review.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Revisão' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Editar Orçamento' }),
    ).toBeVisible()
  },
}

const navOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('navigation', { name: 'Etapas do cupom' })
const stepItemsOf = (canvasElement: HTMLElement) =>
  within(navOf(canvasElement)).getAllByRole('listitem')
const stepButtonOf = (canvasElement: HTMLElement, name: RegExp) =>
  within(navOf(canvasElement)).getByRole('button', { name })
const indicatorOf = (canvasElement: HTMLElement, index: number) =>
  stepItemsOf(canvasElement)[index]?.querySelector(
    '[data-slot="wizard-step-indicator"]',
  )
const previousButtonOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Anterior' })
const nextButtonOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Próximo' })
const panelOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('[data-slot="wizard-panel"]')

export const StepsInOrderedListInsideNamedNav: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(stepItemsOf(canvasElement)[0]?.parentElement?.tagName).toBe(
      'OL',
    )
    await expect(stepItemsOf(canvasElement)).toHaveLength(3)
    await expect(stepButtonOf(canvasElement, /^Tipo/).textContent).toBe(
      'TipoEscolha o tipo',
    )
  },
}

export const StatusFromPositionAgainstValue: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(
      stepItemsOf(canvasElement).map((item) =>
        item.getAttribute('data-status'),
      ),
    ).toEqual(['complete', 'current', 'upcoming'])
    await expect(stepButtonOf(canvasElement, /^Detalhes/)).toHaveAttribute(
      'aria-current',
      'step',
    )
    await expect(
      stepButtonOf(canvasElement, /^Tipo/).hasAttribute('aria-current'),
    ).toBe(false)
  },
}

export const IndicatorShowsIconOrNumber: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(
      indicatorOf(canvasElement, 0)?.querySelector('[data-testid="type-icon"]'),
    ).not.toBeNull()
    await expect(indicatorOf(canvasElement, 0)).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(indicatorOf(canvasElement, 1)?.textContent).toBe('2')
    await expect(indicatorOf(canvasElement, 2)?.textContent).toBe('3')
  },
}

export const IndicatorShowsCheckWhenComplete: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: { ...behaviorArgs(), defaultValue: 'review' },
  play: async ({ canvasElement }) => {
    await expect(
      indicatorOf(canvasElement, 1)?.querySelector('svg'),
    ).not.toBeNull()
    await expect(indicatorOf(canvasElement, 1)?.textContent).toBe('')
  },
}

export const SelectsAnotherStepAndSkipsCurrent: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    await userEvent.click(stepButtonOf(canvasElement, /^Detalhes/))

    await expect(args.onValueChange).not.toHaveBeenCalled()

    await userEvent.click(stepButtonOf(canvasElement, /^Tipo/))

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('type')
  },
}

export const DisabledStepOutOfReach: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const review = stepButtonOf(canvasElement, /^Revisão/)

    await userEvent.click(review)

    await expect(review).toBeDisabled()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
}

export const PanelNamedByCurrentStep: BehaviorStory = {
  args: behaviorArgs(),
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole('region', {
      name: 'Detalhes',
    })

    await expect(panel).toHaveAttribute('data-slot', 'wizard-panel')
    await expect(panel).toHaveAttribute('tabindex', '-1')
    await expect(panel.textContent).toBe('Conteúdo')
  },
}

export const PanelUnnamedWhenValueIsNotAStep: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: { ...behaviorArgs(), defaultValue: 'missing' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('region')).toBeNull()
    await expect(
      stepItemsOf(canvasElement).every(
        (item) => item.getAttribute('data-status') === 'upcoming',
      ),
    ).toBe(true)
  },
}

export const NavOnOuterCardPanelOnRaisedCard: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: { ...behaviorArgs(), className: 'max-w-4xl' },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector(
      '[data-slot="wizard"]',
    ) as HTMLElement
    const shell = root.querySelector('[data-slot="card"]') as HTMLElement
    const panel = within(canvasElement).getByRole('region', {
      name: 'Detalhes',
    })
    const panelCard = panel.parentElement as HTMLElement

    await expect(root.className).toContain('max-w-4xl')
    await expect(shell.parentElement).toBe(root)
    await expect(navOf(canvasElement).parentElement).toBe(shell)
    await expect(panelCard).toHaveAttribute('data-slot', 'card')
    await expect(panelCard.parentElement).toBe(shell)
    await expect(shell.className).toContain('bg-muted')
    await expect(panelCard.className).not.toContain('bg-muted')
  },
}

export const FocusesPanelWhenJumpUnmountsFocusedElement: BehaviorStory = {
  args: behaviorArgs(),
  tags: ['!dev', '!autodocs'],
  render: () => <JumpingWizard />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const edit = canvas.getByRole('button', { name: 'Editar tipo' })

    await expect(canvasElement.ownerDocument.activeElement).not.toBe(
      canvas.getByRole('region', { name: 'Revisão' }),
    )

    await userEvent.click(edit)

    await waitFor(() =>
      expect(canvasElement.ownerDocument.activeElement).toBe(
        canvas.getByRole('region', { name: 'Tipo' }),
      ),
    )
  },
}

export const KeepsFocusOnNavStepAfterClick: BehaviorStory = {
  args: behaviorArgs(),
  tags: ['!dev', '!autodocs'],
  render: () => <JumpingWizard />,
  play: async ({ canvasElement }) => {
    const typeStep = stepButtonOf(canvasElement, /^Tipo/)

    await userEvent.click(typeStep)

    await expect(
      within(canvasElement).getByRole('region', { name: 'Tipo' }),
    ).toBeVisible()
    await expect(canvasElement.ownerDocument.activeElement).toBe(typeStep)
  },
}

export const ActionsInFooter: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: { ...behaviorArgs(), children: <BehaviorFooter /> },
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('[data-slot="wizard-footer"]')

    await expect(footer?.contains(previousButtonOf(canvasElement))).toBe(true)
    await expect(footer?.contains(nextButtonOf(canvasElement))).toBe(true)
    await expect(previousButtonOf(canvasElement)).toHaveAttribute(
      'data-slot',
      'wizard-previous',
    )
    await expect(nextButtonOf(canvasElement)).toHaveAttribute(
      'data-slot',
      'wizard-next',
    )
  },
}

export const PreviousDisabledOnFirstStep: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: <BehaviorFooter />,
    defaultValue: 'type',
  },
  play: async ({ canvasElement }) => {
    await expect(previousButtonOf(canvasElement)).toBeDisabled()
    await expect(nextButtonOf(canvasElement)).toBeEnabled()
  },
}

export const NextDisabledOnLastStep: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: <BehaviorFooter />,
    defaultValue: 'review',
  },
  play: async ({ canvasElement }) => {
    await expect(previousButtonOf(canvasElement)).toBeEnabled()
    await expect(nextButtonOf(canvasElement)).toBeDisabled()
  },
}

export const MovesToAdjacentStepsIncludingDisabled: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: <BehaviorFooter />,
    defaultValue: 'type',
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(nextButtonOf(canvasElement))
    await userEvent.click(nextButtonOf(canvasElement))
    await userEvent.click(previousButtonOf(canvasElement))

    await expect(args.onValueChange).toHaveBeenNthCalledWith(1, 'details')
    await expect(args.onValueChange).toHaveBeenNthCalledWith(2, 'review')
    await expect(args.onValueChange).toHaveBeenNthCalledWith(3, 'details')
    await expect(args.onValueChange).toHaveBeenCalledTimes(3)
  },
}

export const FocusesPanelAfterMove: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: <BehaviorFooter />,
    defaultValue: 'type',
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(nextButtonOf(canvasElement))

    await waitFor(() =>
      expect(canvasElement.ownerDocument.activeElement).toBe(
        panelOf(canvasElement),
      ),
    )
    await expect(
      panelOf(canvasElement)?.getAttribute('aria-labelledby'),
    ).toBeTruthy()
  },
}

export const StaysWhenConsumerPreventsClick: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: (
      <BehaviorFooter
        nextProps={{ onClick: (event) => event.preventDefault() }}
      />
    ),
    defaultValue: 'type',
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(nextButtonOf(canvasElement))

    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(stepButtonOf(canvasElement, /^Tipo/)).toHaveAttribute(
      'aria-current',
      'step',
    )
  },
}

export const KeepsConsumerDisabledOnNext: BehaviorStory = {
  render: renderBehavior,
  tags: ['!dev', '!autodocs'],
  args: {
    ...behaviorArgs(),
    children: <BehaviorFooter nextProps={{ disabled: true }} />,
    defaultValue: 'type',
  },
  play: async ({ canvasElement }) => {
    await expect(nextButtonOf(canvasElement)).toBeDisabled()
  },
}
