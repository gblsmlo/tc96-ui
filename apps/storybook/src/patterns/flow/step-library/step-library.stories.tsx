import {
  ChatCenteredTextIcon,
  DatabaseIcon,
  RobotIcon,
  WrenchIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FLOW_STEP_TRANSFER_TYPE,
  FlowRunCard,
  type FlowStepGroup,
  FlowStepLibrary,
  FlowStepLibraryGroup,
  FlowStepLibraryItem,
  type FlowStepType,
  groupStepTypes,
  parseStepTransfer,
} from '@tc96/patterns'
import { expect, fn, userEvent, within } from 'storybook/test'
import { agentStepTypes } from './fixtures/agent'
import { failedRun, notRunRun } from './fixtures/runs'
import { workflowStepTypes } from './fixtures/workflow'
import { stepLibraryControlArgs } from './step-library-controls.ts'
import { EditorFrame, PartFrame } from './step-library-frame.tsx'
import { ComposedStepLibrary, workflowGroups } from './step-library-layouts.tsx'
import {
  flowRunCardPtBr,
  flowStepLibraryPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'

const meta = {
  args: { ...flowStepLibraryPtBr, groups: workflowGroups, onAdd: fn() },
  component: FlowStepLibrary,
  decorators: [EditorFrame],
  parameters: { layout: 'padded' },
  subcomponents: { FlowRunCard, FlowStepLibraryGroup, FlowStepLibraryItem },
  title: 'Patterns/Flow/Step Library',
} satisfies Meta<typeof FlowStepLibrary>

export default meta

type Story = StoryObj<typeof meta>

const addStep = () => {}

const messages: FlowStepGroup = {
  label: 'Mensagens',
  types: workflowStepTypes.filter((type) => type.group === 'Mensagens'),
}

export const Default: Story = {
  render: () => <ComposedStepLibrary {...stepLibraryControlArgs} />,
}

export const Collapsed: Story = {
  render: () => <ComposedStepLibrary {...stepLibraryControlArgs} collapsed />,
}

export const Disabled: Story = {
  render: () => <ComposedStepLibrary {...stepLibraryControlArgs} disabled />,
}

export const Loading: Story = {
  render: () => <ComposedStepLibrary {...stepLibraryControlArgs} loading />,
}

export const Empty: Story = {
  render: () => <ComposedStepLibrary {...stepLibraryControlArgs} empty />,
}

export const RunSucceeded: Story = {
  render: () => (
    <ComposedStepLibrary {...stepLibraryControlArgs} run="success" />
  ),
}

export const RunNotRun: Story = {
  render: () => (
    <ComposedStepLibrary {...stepLibraryControlArgs} run="not-run" />
  ),
}

export const WithoutRunCard: Story = {
  render: () => (
    <ComposedStepLibrary {...stepLibraryControlArgs} runCard={false} />
  ),
}

export const StandaloneGroup: Story = {
  decorators: [PartFrame],
  render: ({ onAdd }) => (
    <FlowStepLibraryGroup group={messages} onAdd={onAdd} />
  ),
}

export const StandaloneRunCard: Story = {
  decorators: [PartFrame],
  render: () => <FlowRunCard {...flowRunCardPtBr} run={failedRun} />,
}

const sendEmail: FlowStepType = {
  description: 'Envia uma mensagem por e-mail',
  group: 'Mensagens',
  id: 'send-email',
  kind: 'action',
  label: 'Enviar e-mail',
}

const readRecord: FlowStepType = {
  group: 'Dados',
  id: 'read-record',
  kind: 'trigger',
  label: 'Ler registro',
}

const groups: FlowStepGroup[] = [
  { label: 'Mensagens', types: [sendEmail] },
  { label: 'Dados', types: [readRecord] },
]

const item = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Enviar e-mail' })

export const GroupsOfDraggableButtons: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={groups} onAdd={onAdd} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getAllByRole('group').map((group) => group.textContent),
    ).toEqual([
      'MensagensEnviar e-mailEnvia uma mensagem por e-mail',
      'DadosLer registro',
    ])
    const messages = canvas.getByRole('group', { name: 'Mensagens' })
    await expect(
      within(messages).getByRole('button', { name: 'Enviar e-mail' }),
    ).toHaveAttribute('draggable', 'true')
    await expect(
      within(canvas.getByRole('group', { name: 'Dados' })).getByRole('button', {
        name: 'Ler registro',
      }),
    ).toHaveAttribute('draggable', 'true')
  },
  tags: ['!dev', '!autodocs'],
}

export const ClickCallsOnAdd: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={groups} onAdd={onAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Ler registro' }),
    )
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
  tags: ['!dev', '!autodocs'],
}

export const KeyboardAddsStep: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={groups} onAdd={onAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const tabTo = async (target: Element) => {
      for (
        let step = 0;
        step < 10 && document.activeElement !== target;
        step += 1
      )
        await userEvent.tab()
      await expect(target).toHaveFocus()
    }

    await tabTo(canvas.getByRole('button', { name: 'Enviar e-mail' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(sendEmail)

    await tabTo(canvas.getByRole('button', { name: 'Ler registro' }))
    await userEvent.keyboard(' ')
    await expect(args.onAdd).toHaveBeenCalledTimes(2)
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
  tags: ['!dev', '!autodocs'],
}

export const DragStartWritesStepType: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={groups} onAdd={onAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    const dataTransfer = new DataTransfer()
    let effectAllowed = 'all'
    Object.defineProperty(dataTransfer, 'effectAllowed', {
      get: () => effectAllowed,
      set: (value: string) => {
        effectAllowed = value
      },
    })
    item(canvasElement).dispatchEvent(
      new DragEvent('dragstart', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      }),
    )
    await expect(
      parseStepTransfer(dataTransfer.getData(FLOW_STEP_TRANSFER_TYPE)),
    ).toEqual(sendEmail)
    await expect(dataTransfer.getData('text/plain')).toBe('Enviar e-mail')
    await expect(effectAllowed).toBe('copy')
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingShowsSkeletons: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary
      {...flowStepLibraryPtBr}
      groups={[]}
      loading
      onAdd={onAdd}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Passos' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(
      canvasElement.querySelectorAll('[data-slot="skeleton"]').length,
    ).toBeGreaterThan(0)
    await expect(canvas.queryByRole('button')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyWithoutGroups: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={[]} onAdd={onAdd} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Nenhum passo disponível')).toBeVisible()
    await expect(canvas.queryByRole('group')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LabelsNameAndDescribePanel: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary
      groups={groups}
      labels={{
        ...flowStepLibraryPtBr.labels,
        hint: 'Dica',
        title: 'Biblioteca',
      }}
      onAdd={onAdd}
    />
  ),
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole('region', {
      name: 'Biblioteca',
    })
    await expect(panel).toHaveAccessibleDescription('Dica')
    await expect(
      within(panel).getByRole('heading', { level: 2, name: 'Biblioteca' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const ChildrenFillFooter: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary {...flowStepLibraryPtBr} groups={groups} onAdd={onAdd}>
      <p>Última execução</p>
    </FlowStepLibrary>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="flow-step-library-footer"]')
        ?.textContent,
    ).toBe('Última execução')
  },
  tags: ['!dev', '!autodocs'],
}

export const CollapsedKeepsNames: Story = {
  decorators: [EditorFrame],
  render: ({ onAdd }) => (
    <FlowStepLibrary
      {...flowStepLibraryPtBr}
      collapsed
      groups={groups}
      onAdd={onAdd}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const panel = canvas.getByRole('region', { name: 'Passos' })
    await expect(panel).toHaveAttribute('data-collapsed', 'true')
    await expect(panel).not.toHaveAttribute('aria-describedby')
    await expect(
      within(canvas.getByRole('group', { name: 'Mensagens' })).getByRole(
        'button',
        { name: 'Enviar e-mail' },
      ),
    ).toBeVisible()
    await expect(canvas.queryByText('Envia uma mensagem por e-mail')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const ItemDescribedByDescription: Story = {
  decorators: [PartFrame],
  render: ({ onAdd }) => <FlowStepLibraryItem onAdd={onAdd} type={sendEmail} />,
  play: async ({ canvasElement }) => {
    const button = item(canvasElement)
    await expect(button).toHaveAccessibleDescription(
      'Envia uma mensagem por e-mail',
    )
    const id = button.getAttribute('aria-describedby')
    await expect(document.getElementById(id as string)?.textContent).toBe(
      'Envia uma mensagem por e-mail',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CollapsedItemDropsDescription: Story = {
  decorators: [PartFrame],
  render: ({ onAdd }) => (
    <FlowStepLibraryItem collapsed onAdd={onAdd} type={sendEmail} />
  ),
  play: async ({ canvasElement }) => {
    await expect(item(canvasElement)).not.toHaveAttribute('aria-describedby')
  },
  tags: ['!dev', '!autodocs'],
}

export const DisabledBlocksClickAndDrag: Story = {
  decorators: [PartFrame],
  render: ({ onAdd }) => (
    <FlowStepLibraryItem disabled onAdd={onAdd} type={sendEmail} />
  ),
  play: async ({ args, canvasElement }) => {
    const button = item(canvasElement)
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('draggable', 'false')
    button.click()
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RunCardStatusAndProgress: Story = {
  decorators: [PartFrame],
  render: () => (
    <FlowRunCard
      {...flowRunCardPtBr}
      run={{
        completed: 2,
        note: 'Enviar e-mail falhou',
        status: 'failed',
        total: 4,
      }}
    />
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('region', {
      name: 'Última execução',
    })
    await expect(card).toHaveAttribute('data-status', 'failed')
    await expect(within(card).getByText('Falhou')).toBeVisible()
    await expect(within(card).getByText('Enviar e-mail falhou')).toBeVisible()
    await expect(
      within(card).getByRole('progressbar', { name: 'Última execução: 50%' }),
    ).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

export const RunCardDescribesCompletedSteps: Story = {
  decorators: [PartFrame],
  render: () => (
    <FlowRunCard
      {...flowRunCardPtBr}
      run={{ completed: 3, status: 'success', total: 3 }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('3 de 3 passos concluídos')).toBeVisible()
    await expect(
      canvas.getByRole('progressbar', { name: 'Última execução: 100%' }),
    ).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

export const RunCardZeroProgressWithoutSteps: Story = {
  decorators: [PartFrame],
  render: () => (
    <FlowRunCard
      {...flowRunCardPtBr}
      run={{ completed: 0, status: 'not-run', total: 0 }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Não executada')).toBeVisible()
    await expect(
      canvas.getByRole('progressbar', { name: 'Última execução: 0%' }),
    ).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

const agentGroups = groupStepTypes(agentStepTypes)

const agentIcons = {
  'collection-search': <DatabaseIcon aria-hidden="true" />,
  'model-chat': <RobotIcon aria-hidden="true" />,
  'reply-message': <ChatCenteredTextIcon aria-hidden="true" />,
  'tool-call': <WrenchIcon aria-hidden="true" />,
}

export const WorkflowSteps: Story = {
  render: () => (
    <FlowStepLibrary
      {...flowStepLibraryPtBr}
      groups={workflowGroups}
      onAdd={addStep}
    >
      <FlowRunCard {...flowRunCardPtBr} run={failedRun} />
    </FlowStepLibrary>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('group', { name: 'Controle de fluxo' }),
    ).toBeVisible()
    await expect(
      canvas.getByText('Enviar e-mail falhou: caixa de entrada cheia'),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const AgentTools: Story = {
  render: () => (
    <FlowStepLibrary
      groups={agentGroups}
      icons={agentIcons}
      labels={{
        ...flowStepLibraryPtBr.labels,
        hint: 'Arraste uma ferramenta para o agente',
        title: 'Ferramentas',
      }}
      onAdd={addStep}
    >
      <FlowRunCard {...flowRunCardPtBr} run={notRunRun} />
    </FlowStepLibrary>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Ferramentas' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Buscar na coleção' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}
