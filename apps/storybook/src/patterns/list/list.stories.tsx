import {
  BellRingingIcon,
  BuildingIcon,
  CalendarDotsIcon,
  ChatCircleIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  FileImageIcon,
  FileTextIcon,
  PencilSimpleIcon,
  type Icon as PhosphorIcon,
  ShieldCheckIcon,
  SignatureIcon,
  SparkleIcon,
  TrashIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { Checkbox } from '@tc96/ui/checkbox'
import { CheckboxGroup } from '@tc96/ui/checkbox-group'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { List } from '@tc96/ui/patterns'
import { Radio, RadioGroup } from '@tc96/ui/radio-group'
import { useState } from 'react'
import {
  expect,
  fn,
  isInaccessible,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { IconSlot, Slot } from '../../test-utils/anatomy-slot'
import { ListCanvas } from './list-canvas.tsx'
import { type ListControls, listControlArgs } from './list-controls.ts'
import {
  ComposedList,
  DividedRowsFormation,
  dividedListClassName,
  LeadingChoiceRowsFormation,
  LinkRowsFormation,
  ListChevron,
  MultipleChoiceRowsFormation,
  SingleChoiceRowsFormation,
  StackedRowsFormation,
} from './list-layouts.tsx'

interface ListStoryArgs extends ListControls {
  onDownload: () => void
  onValueChange: (value: unknown) => void
}

const meta = {
  args: {
    ...listControlArgs,
    onDownload: fn(),
    onValueChange: fn(),
  },
  component: List,
  decorators: [ListCanvas],
  render: ({ onDownload, onValueChange, ...controls }) => (
    <ComposedList {...controls} />
  ),
  title: 'Patterns/List',
} satisfies Meta<ListStoryArgs>

export default meta

type Story = StoryObj<ListStoryArgs>

export const Default: Story = {
  render: ({
    actions,
    description,
    element,
    iconColor,
    onDownload,
    title,
    variant,
  }) => (
    <List
      actions={
        actions ? (
          element === 'div' ? (
            <>
              <Button
                aria-label={`Download ${title}`}
                onClick={onDownload}
                size="icon-sm"
                variant="ghost"
              >
                <DownloadSimpleIcon aria-hidden="true" />
              </Button>
              <Menu>
                <MenuTrigger
                  aria-label={`More actions for ${title}`}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>
                    <PencilSimpleIcon aria-hidden="true" />
                    Rename
                  </MenuItem>
                  <MenuItem variant="destructive">
                    <TrashIcon aria-hidden="true" />
                    Delete
                  </MenuItem>
                </MenuPopup>
              </Menu>
            </>
          ) : (
            <ListChevron />
          )
        ) : undefined
      }
      description={description || undefined}
      icon={<FileTextIcon aria-hidden="true" />}
      iconColor={iconColor || undefined}
      render={
        element === 'a'
          ? (props) => <a {...props} href="#quarterly-report" />
          : element === 'button'
            ? (props) => <button {...props} type="button" />
            : undefined
      }
      title={title}
      variant={variant}
    />
  ),
}

export const StackedRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Outline rows in a list, 8px apart, each with its own border and its actions at the end. For a short list on a page or in a card body.',
      },
    },
  },
  render: () => <StackedRowsFormation />,
}

export const DividedRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Plain rows in one bordered list, with a line between them. For a longer list that reads as one block.',
      },
    },
  },
  render: () => <DividedRowsFormation />,
}

export const LinkRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Plain rows in one bordered list, each row a link with a chevron at the end. For a list of destinations or calls to action, where the whole row is the target.',
      },
    },
  },
  render: () => <LinkRowsFormation />,
}

export const SingleChoiceRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Outline rows in a `RadioGroup`, each row a `label` with a `Radio` at the end; the checked row takes the primary border. For one choice among options that need an icon and a line of detail.',
      },
    },
  },
  render: () => <SingleChoiceRowsFormation />,
}

export const LeadingChoiceRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Plain rows joined in one bordered list inside a `RadioGroup`, each row a `label` with the `Radio` in `leading`, before the icon; the checked row takes a muted background. For a single choice in a dense list.',
      },
    },
  },
  render: () => <LeadingChoiceRowsFormation />,
}

export const MultipleChoiceRows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Outline rows in a `CheckboxGroup`, each row a `label` with a `Checkbox` at the end; every checked row takes the primary border. For several choices that need an icon and a line of detail.',
      },
    },
  },
  render: () => <MultipleChoiceRowsFormation />,
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <List
      actions={<Slot name="actions" />}
      description={<Slot name="description" />}
      icon={<IconSlot />}
      title={<Slot name="title" />}
    />
  ),
}

const slot = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${name}"]`)

const rowOf = (element: HTMLElement) => {
  const row = element.closest<HTMLElement>('[data-slot="list"]')
  if (!row) throw new Error('No icon row around the element')
  return row
}

export const IconIsHiddenFromAssistiveTechnology: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} />,
  play: async ({ canvasElement }) => {
    const frame = slot(canvasElement, 'icon-frame')

    await expect(frame).not.toBeNull()
    await expect(isInaccessible(frame as HTMLElement)).toBe(true)
  },
}

export const LongTitleTruncatesAndActionsKeepTheirWidth: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedList
      {...listControlArgs}
      title="Quarterly report for the board meeting with every regional appendix"
    />
  ),
  play: async ({ canvasElement }) => {
    const row = slot(canvasElement, 'list') as HTMLElement
    const title = slot(canvasElement, 'list-title') as HTMLElement
    const download = within(canvasElement).getByRole('button', {
      name: /^Download/,
    })

    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth)
    await expect(download.getBoundingClientRect().width).toBe(28)
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
  },
}

export const LongDescriptionClampsAtTwoLines: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedList
      {...listControlArgs}
      description="Updated 2 hours ago by Anna, who added the regional appendix, the new revenue chart and the notes from the finance review"
    />
  ),
  play: async ({ canvasElement }) => {
    const description = slot(canvasElement, 'list-description') as HTMLElement
    const lineHeight = Number.parseFloat(
      getComputedStyle(description).lineHeight,
    )

    await expect(description.scrollHeight).toBeGreaterThan(
      description.clientHeight,
    )
    await expect(description.clientHeight).toBeCloseTo(lineHeight * 2, 0)
  },
}

export const NoDescriptionWithoutDescription: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} description="" />,
  play: async ({ canvasElement }) => {
    await expect(slot(canvasElement, 'list-title')).toHaveTextContent(
      'Quarterly report',
    )
    await expect(slot(canvasElement, 'list-description')).toBeNull()
  },
}

export const NoActionsWithoutActions: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} actions={false} />,
  play: async ({ canvasElement }) => {
    await expect(slot(canvasElement, 'list-actions')).toBeNull()
    await expect(within(canvasElement).queryAllByRole('button')).toHaveLength(0)
  },
}

export const ActionsAreReachedByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onDownload: fn() },
  render: (args) => (
    <ComposedList {...listControlArgs} onDownload={args.onDownload} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const download = canvas.getByRole('button', {
      name: 'Download Quarterly report',
    })
    const more = canvas.getByRole('button', {
      name: 'More actions for Quarterly report',
    })

    await userEvent.tab()
    await expect(download).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onDownload).toHaveBeenCalledOnce()
    await userEvent.tab()
    await expect(more).toHaveFocus()
  },
}

export const PlainVariantDropsTheBorder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} variant="plain" />,
  play: async ({ canvasElement }) => {
    const row = slot(canvasElement, 'list') as HTMLElement
    const style = getComputedStyle(row)

    await expect(row).toHaveAttribute('data-variant', 'plain')
    await expect(style.borderTopWidth).toBe('0px')
    await expect(style.borderTopLeftRadius).toBe('0px')
  },
}

export const OutlineVariantDrawsTheBorder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} />,
  play: async ({ canvasElement }) => {
    const row = slot(canvasElement, 'list') as HTMLElement
    const style = getComputedStyle(row)

    await expect(row).toHaveAttribute('data-variant', 'outline')
    await expect(style.borderTopWidth).toBe('1px')
    await expect(style.borderTopLeftRadius).not.toBe('0px')
  },
}

export const IconColorTintsTheFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} iconColor="#2563eb" />,
  play: async ({ canvasElement }) => {
    const frame = slot(canvasElement, 'icon-frame') as HTMLElement

    await expect(getComputedStyle(frame).color).toBe('rgb(37, 99, 235)')
  },
}

export const ButtonRowFillsTheWidthWithTextAtTheStart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} element="button" />,
  play: async ({ canvasElement }) => {
    const row = within(canvasElement).getByRole('button', {
      name: /^Quarterly report/,
    })
    const frame = row.parentElement as HTMLElement

    await expect(row.tagName).toBe('BUTTON')
    await expect(row).toHaveAttribute('data-slot', 'list')
    await expect(row.getBoundingClientRect().width).toBe(
      frame.getBoundingClientRect().width,
    )
    await expect(getComputedStyle(row).textAlign).toBe('start')
  },
}

export const LinkRowIsOneLinkWithNoInnerControl: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LinkRowsFormation />,
  play: async ({ canvasElement }) => {
    const links = within(canvasElement).getAllByRole('link')
    const [members] = links

    await expect(links).toHaveLength(3)
    await expect(members).toHaveAccessibleName(/^Members/)
    await expect(members).toHaveAttribute('href', '#members')
    await expect(members).toHaveAttribute('data-slot', 'list')
    await expect(
      within(members as HTMLElement).queryAllByRole('button'),
    ).toHaveLength(0)
    await userEvent.tab()
    await expect(members).toHaveFocus()
  },
}

export const SingleChoiceChecksTheClickedRow: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onValueChange: fn() },
  render: (args) => (
    <SingleChoiceRowsFormation onValueChange={args.onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const email = canvas.getByRole('radio', { name: /^Email/ })
    const sms = canvas.getByRole('radio', { name: /^SMS/ })

    await expect(email).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(canvas.getByText('A text message to your phone'))
    await waitFor(() => expect(sms).toHaveAttribute('aria-checked', 'true'))
    await expect(email).toHaveAttribute('aria-checked', 'false')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'sms',
      expect.anything(),
    )
  },
}

export const CheckedChoiceRowChangesItsBorder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SingleChoiceRowsFormation />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const emailRow = rowOf(canvas.getByRole('radio', { name: /^Email/ }))
    const smsRow = rowOf(canvas.getByRole('radio', { name: /^SMS/ }))
    const checkedBorder = getComputedStyle(emailRow).borderTopColor
    const uncheckedBorder = getComputedStyle(smsRow).borderTopColor

    await expect(checkedBorder).not.toBe(uncheckedBorder)
    await userEvent.click(smsRow)
    await waitFor(() =>
      expect(getComputedStyle(smsRow).borderTopColor).toBe(checkedBorder),
    )
    await expect(getComputedStyle(emailRow).borderTopColor).toBe(
      uncheckedBorder,
    )
  },
}

export const MultipleChoiceTogglesEachRow: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onValueChange: fn() },
  render: (args) => (
    <MultipleChoiceRowsFormation onValueChange={args.onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const onValueChange = args.onValueChange
    const email = canvas.getByRole('checkbox', { name: /^Email/ })
    const push = canvas.getByRole('checkbox', { name: /^Push/ })

    await userEvent.click(rowOf(push))
    await waitFor(() => expect(push).toHaveAttribute('aria-checked', 'true'))
    await expect(email).toHaveAttribute('aria-checked', 'true')
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['email', 'push'],
      expect.anything(),
    )
    await userEvent.click(rowOf(email))
    await waitFor(() => expect(email).toHaveAttribute('aria-checked', 'false'))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['push'],
      expect.anything(),
    )
  },
}
interface Entry {
  color?: string
  description: string
  icon: PhosphorIcon
  id: string
  title: string
}

const attachments: readonly Entry[] = [
  {
    description: 'Enviado ontem por Marina Costa · 1,2 MB',
    icon: FileTextIcon,
    id: 'peticao',
    title: 'Petição inicial.pdf',
  },
  {
    description: 'Enviado em 12 de nov. por Rafael Lima · 340 KB',
    icon: SignatureIcon,
    id: 'procuracao',
    title: 'Procuração assinada.pdf',
  },
  {
    description: 'Enviado em 10 de nov. pelo cliente · 2,8 MB',
    icon: FileImageIcon,
    id: 'comprovante',
    title: 'Comprovante de residência.jpg',
  },
]

const AttachmentActions = ({ name }: Readonly<{ name: string }>) => (
  <>
    <Button aria-label={`Baixar ${name}`} size="icon-sm" variant="ghost">
      <DownloadSimpleIcon aria-hidden="true" />
    </Button>
    <Menu>
      <MenuTrigger
        aria-label={`Mais ações de ${name}`}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>
          <PencilSimpleIcon aria-hidden="true" />
          Renomear
        </MenuItem>
        <MenuItem variant="destructive">
          <TrashIcon aria-hidden="true" />
          Excluir
        </MenuItem>
      </MenuPopup>
    </Menu>
  </>
)

export const Attachments: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'The attachments of a lawsuit, on the [Stacked Rows](?path=/story/patterns-list-layouts--stacked-rows) layout: each file with Baixar and a menu to rename or delete it.',
      },
    },
  },
  render: () => (
    <ul aria-label="Anexos" className="flex flex-col gap-2">
      {attachments.map((file) => (
        <li key={file.id}>
          <List
            actions={<AttachmentActions name={file.title} />}
            description={file.description}
            icon={<file.icon aria-hidden="true" />}
            title={file.title}
          />
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Anexos' })

    await expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    await expect(
      within(list).getByRole('button', { name: 'Baixar Petição inicial.pdf' }),
    ).toBeVisible()
  },
}

const integrations: readonly Entry[] = [
  {
    color: '#2563eb',
    description: 'Audiências e prazos na agenda do escritório',
    icon: CalendarDotsIcon,
    id: 'agenda',
    title: 'Agenda',
  },
  {
    color: '#16a34a',
    description: 'Avisos de andamento para o cliente',
    icon: ChatCircleIcon,
    id: 'mensagens',
    title: 'Mensagens',
  },
  {
    color: '#9333ea',
    description: 'Contratos e procurações assinados online',
    icon: SignatureIcon,
    id: 'assinatura',
    title: 'Assinatura eletrônica',
  },
]

function IntegrationsList() {
  const [connected, setConnected] = useState<readonly string[]>(['agenda'])
  const toggle = (id: string) =>
    setConnected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )

  return (
    <ul aria-label="Integrações" className={dividedListClassName}>
      {integrations.map((integration) => {
        const isConnected = connected.includes(integration.id)

        return (
          <li key={integration.id}>
            <List
              actions={
                <Button
                  aria-label={`${isConnected ? 'Desconectar' : 'Conectar'} ${integration.title}`}
                  onClick={() => toggle(integration.id)}
                  size="sm"
                  variant={isConnected ? 'ghost' : 'outline'}
                >
                  {isConnected ? 'Desconectar' : 'Conectar'}
                </Button>
              }
              description={integration.description}
              icon={<integration.icon aria-hidden="true" />}
              iconColor={integration.color}
              title={integration.title}
              variant="plain"
            />
          </li>
        )
      })}
    </ul>
  )
}

export const Integrations: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'The integrations of an office, on the [Divided Rows](?path=/story/patterns-list-layouts--divided-rows) layout: each service tinted with its color, with Conectar or Desconectar at the end.',
      },
    },
  },
  render: () => <IntegrationsList />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('button', { name: 'Desconectar Agenda' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Conectar Mensagens' }),
    ).toBeVisible()
  },
}

const settings: readonly Entry[] = [
  {
    description: 'Nome, foto e senha',
    icon: UserIcon,
    id: 'perfil',
    title: 'Perfil',
  },
  {
    description: 'Razão social, CNPJ e endereço',
    icon: BuildingIcon,
    id: 'escritorio',
    title: 'Dados do escritório',
  },
  {
    description: 'Convide a equipe e defina o que cada um vê',
    icon: UsersIcon,
    id: 'usuarios',
    title: 'Usuários e permissões',
  },
  {
    description: 'Plano, faturas e forma de pagamento',
    icon: CreditCardIcon,
    id: 'faturamento',
    title: 'Faturamento',
  },
]

export const AccountSettings: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'The sections of the account settings, on the [Link Rows](?path=/story/patterns-list-layouts--link-rows) layout: each row opens its page.',
      },
    },
  },
  render: () => (
    <nav aria-label="Configurações">
      <ul className={dividedListClassName}>
        {settings.map((section) => (
          <li key={section.id}>
            <List
              actions={<ListChevron />}
              description={section.description}
              icon={<section.icon aria-hidden="true" />}
              render={(props) => <a {...props} href={`#${section.id}`} />}
              title={section.title}
              variant="plain"
            />
          </li>
        ))}
      </ul>
    </nav>
  ),
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Configurações',
    })

    await expect(within(nav).getAllByRole('link')).toHaveLength(4)
  },
}

const plans: readonly Entry[] = [
  {
    description: 'R$ 49 por mês · até 3 usuários',
    icon: ShieldCheckIcon,
    id: 'essencial',
    title: 'Essencial',
  },
  {
    description: 'R$ 129 por mês · até 10 usuários e automações',
    icon: SparkleIcon,
    id: 'profissional',
    title: 'Profissional',
  },
  {
    description: 'R$ 349 por mês · usuários ilimitados e suporte dedicado',
    icon: BuildingIcon,
    id: 'escritorio',
    title: 'Escritório',
  },
]

export const ChoosePlan: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'The plan step of a sign-up, on the [Single Choice Rows](?path=/story/patterns-list-layouts--single-choice-rows) layout: Profissional starts checked.',
      },
    },
  },
  render: () => (
    <RadioGroup
      aria-label="Plano"
      className="gap-2"
      defaultValue="profissional"
    >
      {plans.map((plan) => (
        <List
          actions={<Radio value={plan.id} />}
          description={plan.description}
          icon={<plan.icon aria-hidden="true" />}
          key={plan.id}
          render={(props) => (
            // biome-ignore lint/a11y/noLabelWithoutControl: the Radio in actions is the control
            <label {...props} />
          )}
          title={plan.title}
        />
      ))}
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('radio')).toHaveLength(3)
    await expect(
      canvas.getByRole('radio', { name: /^Profissional/ }),
    ).toHaveAttribute('aria-checked', 'true')
  },
}

const channels: readonly Entry[] = [
  {
    description: 'Um resumo diário na sua caixa de entrada',
    icon: EnvelopeSimpleIcon,
    id: 'email',
    title: 'E-mail',
  },
  {
    description: 'Um aviso no celular quando um prazo vence hoje',
    icon: DeviceMobileIcon,
    id: 'push',
    title: 'Notificação no celular',
  },
  {
    description: 'Um alerta na barra do app a cada nova intimação',
    icon: BellRingingIcon,
    id: 'app',
    title: 'Alerta no app',
  },
]

export const NotificationChannels: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'Where the deadline alerts reach a lawyer, on the [Multiple Choice Rows](?path=/story/patterns-list-layouts--multiple-choice-rows) layout: E-mail and Alerta no app start checked.',
      },
    },
  },
  render: () => (
    <CheckboxGroup
      aria-label="Canais de aviso"
      className="items-stretch gap-2"
      defaultValue={['email', 'app']}
    >
      {channels.map((channel) => (
        <List
          actions={<Checkbox value={channel.id} />}
          description={channel.description}
          icon={<channel.icon aria-hidden="true" />}
          key={channel.id}
          render={(props) => (
            // biome-ignore lint/a11y/noLabelWithoutControl: the Checkbox in actions is the control
            <label {...props} />
          )}
          title={channel.title}
        />
      ))}
    </CheckboxGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('checkbox')).toHaveLength(3)
    await expect(
      canvas.getByRole('checkbox', { name: /^E-mail/ }),
    ).toHaveAttribute('aria-checked', 'true')
  },
}
