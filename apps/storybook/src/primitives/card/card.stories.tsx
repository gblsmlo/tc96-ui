import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import type { ComponentProps, ReactNode } from 'react'
import { expect, userEvent, within } from 'storybook/test'

const title = 'Card title'
const description = 'A sentence about what the card holds.'
const content = 'The panel holds the main content of the card.'
const footer = 'A note or the actions that apply to the card.'

const members = [
  { email: 'ana.souza@northwind.example', name: 'Ana Souza', role: 'Owner' },
  { email: 'bruno.lima@northwind.example', name: 'Bruno Lima', role: 'Admin' },
  { email: 'carla.reis@northwind.example', name: 'Carla Reis', role: 'Member' },
]

interface SampleCardOptions {
  action?: boolean
  panel?: boolean
  separators?: boolean
}

const sampleCard = (
  props: ComponentProps<typeof Card>,
  { action = false, panel = true, separators = false }: SampleCardOptions = {},
) => (
  <Card {...props}>
    <CardHeader className={separators ? 'border-b' : undefined}>
      <CardTitle id="card-title">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
      {action ? (
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      ) : null}
    </CardHeader>
    {panel ? (
      <CardPanel>
        <p className="text-sm">{content}</p>
      </CardPanel>
    ) : null}
    <CardFooter className={separators ? 'border-t' : undefined}>
      <p className="text-muted-foreground text-sm">{footer}</p>
    </CardFooter>
  </Card>
)

const SampleFrame = ({ children }: Readonly<{ children: ReactNode }>) => (
  <CardFrame>
    <CardFrameHeader>
      <CardFrameTitle>Frame title</CardFrameTitle>
      <CardFrameDescription>
        A sentence about the cards below.
      </CardFrameDescription>
      <CardFrameAction>
        <Button size="sm" variant="outline">
          Add
        </Button>
      </CardFrameAction>
    </CardFrameHeader>
    {children}
    <CardFrameFooter>
      <p className="text-muted-foreground text-sm">
        A note about every card in the frame.
      </p>
    </CardFrameFooter>
  </CardFrame>
)

const meta = {
  component: Card,
  decorators: [
    (Story) => (
      <div className="w-md max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  render: (args) => sampleCard(args),
  subcomponents: {
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardFrame,
    CardFrameAction,
    CardFrameDescription,
    CardFrameFooter,
    CardFrameHeader,
    CardFrameTitle,
    CardHeader,
    CardPanel,
    CardTitle,
  },
  title: 'Primitives/Card',
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

const slotIn = (root: HTMLElement, slot: string) => {
  const part = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)
  if (!part) throw new Error(`No element with data-slot="${slot}"`)
  return part
}

const resolveRadius = (root: HTMLElement, value: string) => {
  const probe = document.createElement('div')
  probe.style.borderTopLeftRadius = value
  root.append(probe)
  const radius = getComputedStyle(probe).borderTopLeftRadius
  probe.remove()
  return radius
}

const padding = (root: HTMLElement, slot: string) => {
  const style = getComputedStyle(slotIn(root, slot))
  return { bottom: style.paddingBottom, top: style.paddingTop }
}

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('The title is text, not a heading', async () => {
      await expect(canvas.getByText(title)).toBeVisible()
      await expect(canvas.queryByRole('heading')).toBeNull()
    })

    await step('Header, panel and footer share the padding', async () => {
      await expect(padding(canvasElement, 'card-header')).toEqual({
        bottom: '16px',
        top: '24px',
      })
      await expect(padding(canvasElement, 'card-panel')).toEqual({
        bottom: '0px',
        top: '0px',
      })
      await expect(padding(canvasElement, 'card-footer')).toEqual({
        bottom: '24px',
        top: '16px',
      })
    })
  },
}

export const WithAction: Story = {
  render: (args) => sampleCard(args, { action: true }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Every part renders its own element', async () => {
      const slots = [
        'card',
        'card-header',
        'card-title',
        'card-description',
        'card-action',
        'card-panel',
        'card-footer',
      ]
      for (const slot of slots) {
        await expect(slotIn(canvasElement, slot).tagName).toBe('DIV')
      }
      await expect(canvas.getByText(title)).toHaveAttribute(
        'data-slot',
        'card-title',
      )
      await expect(canvas.getByText(description)).toBe(
        slotIn(canvasElement, 'card-description'),
      )
    })

    await step('The action sits beside the title and description', async () => {
      const titleBox = canvas.getByText(title).getBoundingClientRect()
      const descriptionBox = canvas
        .getByText(description)
        .getBoundingClientRect()
      const action = slotIn(
        canvasElement,
        'card-action',
      ).getBoundingClientRect()
      await expect(
        canvas
          .getByRole('button', { name: 'Edit' })
          .closest('[data-slot="card-action"]'),
      ).toBe(slotIn(canvasElement, 'card-action'))
      await expect(action.top).toBe(titleBox.top)
      await expect(action.left).toBeGreaterThan(titleBox.right)
      await expect(action.left).toBeGreaterThan(descriptionBox.right)
      await expect(descriptionBox.left).toBe(titleBox.left)
      await expect(descriptionBox.top).toBeGreaterThan(titleBox.bottom)
    })
  },
}

export const Separated: Story = {
  render: (args) => sampleCard(args, { separators: true }),
  play: async ({ canvasElement }) => {
    await expect(padding(canvasElement, 'card-panel')).toEqual({
      bottom: '24px',
      top: '24px',
    })
    await expect(padding(canvasElement, 'card-header').bottom).toBe('16px')
    await expect(padding(canvasElement, 'card-footer').top).toBe('16px')
  },
}

export const WithoutPanel: Story = {
  render: (args) => sampleCard(args, { panel: false }),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="card-panel"]'),
    ).toBeNull()
    await expect(padding(canvasElement, 'card-header').bottom).toBe('24px')
    await expect(padding(canvasElement, 'card-footer').top).toBe('24px')
  },
}

export const AsSection: Story = {
  args: { 'aria-labelledby': 'card-title', render: <section /> },
  play: async ({ canvasElement }) => {
    const card = slotIn(canvasElement, 'card')
    await expect(card.tagName).toBe('SECTION')
    await expect(card).toHaveClass('flex', 'flex-col', 'border')
    await expect(getComputedStyle(card).flexDirection).toBe('column')
    await expect(getComputedStyle(card).borderTopWidth).toBe('1px')
  },
}

export const FooterActions: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <p className="text-sm">{content}</p>
      </CardPanel>
      <CardFooter className="justify-end gap-2">
        <Button size="sm" variant="ghost">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const edit = canvas.getByRole('button', { name: 'Edit' })
    const cancel = canvas.getByRole('button', { name: 'Cancel' })
    const save = canvas.getByRole('button', { name: 'Save' })
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    await userEvent.tab()
    await expect(edit).toHaveFocus()
    await userEvent.tab()
    await expect(cancel).toHaveFocus()
    await userEvent.tab()
    await expect(save).toHaveFocus()
  },
}

export const InFrame: Story = {
  render: (args) => <SampleFrame>{sampleCard(args)}</SampleFrame>,
  play: async ({ canvasElement, step }) => {
    await step('Every frame part renders its own element', async () => {
      const slots = [
        'card-frame',
        'card-frame-header',
        'card-frame-title',
        'card-frame-description',
        'card-frame-action',
        'card-frame-footer',
      ]
      for (const slot of slots) {
        await expect(slotIn(canvasElement, slot).tagName).toBe('DIV')
      }
      const frame = slotIn(canvasElement, 'card-frame')
      await expect(slotIn(canvasElement, 'card').parentElement).toBe(frame)
      await expect(
        slotIn(canvasElement, 'card-frame-header').parentElement,
      ).toBe(frame)
      await expect(
        slotIn(canvasElement, 'card-frame-footer').parentElement,
      ).toBe(frame)
      const canvas = within(canvasElement)
      await expect(canvas.getByText('Frame title')).toBe(
        slotIn(canvasElement, 'card-frame-title'),
      )
      await expect(canvas.getByText('A sentence about the cards below.')).toBe(
        slotIn(canvasElement, 'card-frame-description'),
      )
    })

    await step('The action is centered beside the header text', async () => {
      const titleBox = slotIn(
        canvasElement,
        'card-frame-title',
      ).getBoundingClientRect()
      const descriptionBox = slotIn(
        canvasElement,
        'card-frame-description',
      ).getBoundingClientRect()
      const action = slotIn(
        canvasElement,
        'card-frame-action',
      ).getBoundingClientRect()
      await expect(action.left).toBeGreaterThan(titleBox.right)
      await expect(descriptionBox.left).toBe(titleBox.left)
      const headerMiddle = (titleBox.top + descriptionBox.bottom) / 2
      const actionMiddle = (action.top + action.bottom) / 2
      await expect(Math.abs(headerMiddle - actionMiddle)).toBeLessThanOrEqual(1)
    })
  },
}

export const StackedInFrame: Story = {
  render: () => (
    <SampleFrame>
      <Card>
        <CardPanel>
          <p className="text-sm">The first card holds one group.</p>
        </CardPanel>
      </Card>
      <Card>
        <CardPanel>
          <p className="text-sm">The second card holds another group.</p>
        </CardPanel>
      </Card>
    </SampleFrame>
  ),
  play: async ({ canvasElement }) => {
    const frame = slotIn(canvasElement, 'card-frame')
    await expect(getComputedStyle(frame).borderTopLeftRadius).toBe(
      resolveRadius(canvasElement, 'var(--radius-2xl)'),
    )
    const cards = frame.querySelectorAll<HTMLElement>('[data-slot="card"]')
    await expect(cards).toHaveLength(2)
    const innerRadius = resolveRadius(canvasElement, 'var(--radius-xl)')
    for (const card of cards) {
      const style = getComputedStyle(card)
      await expect(style.borderTopLeftRadius).toBe(innerRadius)
      await expect(style.borderBottomLeftRadius).toBe(innerRadius)
      await expect(style.marginTop).toBe('-1px')
      await expect(style.marginLeft).toBe('-1px')
      await expect(style.boxShadow).not.toContain('0px 1px 2px')
      await expect(style.backgroundClip).toBe('padding-box')
      await expect(getComputedStyle(card, '::before').display).toBe('none')
    }
    const [first, second] = cards
    await expect(
      Math.round(
        first.getBoundingClientRect().bottom -
          second.getBoundingClientRect().top,
      ),
    ).toBe(2)
  },
}

export const ListInFrame: Story = {
  render: () => (
    <section aria-labelledby="team-members-title">
      <CardFrame>
        <CardFrameHeader>
          <CardFrameTitle
            id="team-members-title"
            render={(props) => <h2 {...props} />}
          >
            Team members
          </CardFrameTitle>
          <CardFrameDescription>
            People with access to the Northwind workspace.
          </CardFrameDescription>
          <CardFrameAction>
            <Button size="sm" variant="outline">
              Invite member
            </Button>
          </CardFrameAction>
        </CardFrameHeader>
        <Card>
          <CardPanel className="p-0">
            <ul className="divide-y">
              {members.map(({ email, name, role }) => (
                <li
                  className="flex items-center justify-between gap-4 px-6 py-3"
                  key={email}
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="font-medium text-sm">{name}</span>
                    <span className="truncate text-muted-foreground text-sm">
                      {email}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-sm">{role}</span>
                </li>
              ))}
            </ul>
          </CardPanel>
        </Card>
        <CardFrameFooter>
          <p className="text-muted-foreground text-sm">3 of 10 seats used</p>
        </CardFrameFooter>
      </CardFrame>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const panel = getComputedStyle(slotIn(canvasElement, 'card-panel'))
    await expect(panel.paddingTop).toBe('0px')
    await expect(panel.paddingInlineStart).toBe('0px')
    await expect(panel.flexGrow).toBe('1')
  },
}

export const ContentAlias: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent>Rendered through CardContent.</CardContent>
      </Card>
      <Card>
        <CardPanel>Rendered through CardPanel.</CardPanel>
      </Card>
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const aliased = canvas.getByText('Rendered through CardContent.')
    const panel = canvas.getByText('Rendered through CardPanel.')
    await expect(aliased).toHaveAttribute('data-slot', 'card-panel')
    await expect(aliased.tagName).toBe(panel.tagName)
    await expect(aliased.className).toBe(panel.className)
  },
}
