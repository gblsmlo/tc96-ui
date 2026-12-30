import {
  DotsThreeIcon,
  EnvelopeSimpleIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import {
  FlowCard,
  FlowCardAction,
  FlowCardBody,
  FlowCardDescription,
  FlowCardFooter,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardMedia,
  FlowCardTitle,
  StatusBadge,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Meter } from '@tc96/primitives/meter'
import preview from '../../../../.storybook/preview'
import { CardFrame, flowCardControls } from './card-fixtures'

const meta = preview.meta({
  component: FlowCard,
  decorators: [CardFrame],
  parameters: { controls: flowCardControls },
  render: (args) => (
    <FlowCard {...args}>
      <FlowCardHeader>
        <FlowCardMedia>
          <EnvelopeSimpleIcon aria-hidden="true" />
        </FlowCardMedia>
        <FlowCardHeading>
          <FlowCardTitle>Enviar cobrança</FlowCardTitle>
          <FlowCardDescription>E-mail ao cliente</FlowCardDescription>
        </FlowCardHeading>
        <FlowCardAction>
          <Button
            aria-label="Ações de Enviar cobrança"
            size="icon-sm"
            variant="ghost"
          >
            <DotsThreeIcon aria-hidden="true" />
          </Button>
        </FlowCardAction>
      </FlowCardHeader>
      <FlowCardFooter>
        <StatusBadge status="success">Sucesso</StatusBadge>
        <span className="text-muted-foreground tabular-nums">200ms</span>
        <Avatar className="ms-auto" size="sm">
          <AvatarFallback className="text-foreground">AS</AvatarFallback>
        </Avatar>
      </FlowCardFooter>
    </FlowCard>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Card/States',
})

/** The step in focus of the editor; its actions stay usable. */
export const Selected = meta.story({ args: { selected: true } })

/** The run is under way; the user waits for its result. */
export const Run = meta.story({
  render: (args) => (
    <FlowCard {...args}>
      <FlowCardHeader>
        <FlowCardMedia
          className="border border-border bg-transparent text-foreground"
          variant="plain"
        >
          <UserPlusIcon aria-hidden="true" />
        </FlowCardMedia>
        <FlowCardHeading>
          <FlowCardTitle>Criar conta no CRM</FlowCardTitle>
          <FlowCardDescription>Com os dados do novo lead</FlowCardDescription>
        </FlowCardHeading>
        <FlowCardAction>
          <Button
            aria-label="Ações de Criar conta no CRM"
            size="icon-sm"
            variant="ghost"
          >
            <DotsThreeIcon aria-hidden="true" />
          </Button>
        </FlowCardAction>
      </FlowCardHeader>
      <FlowCardBody className="pb-1">
        <Meter
          aria-label="Progresso de Criar conta no CRM"
          percent="tip"
          value={85}
          variant="motion"
        />
      </FlowCardBody>
      <FlowCardFooter>
        <StatusBadge status="run">Executando</StatusBadge>
        <span className="text-muted-foreground tabular-nums">800ms</span>
        <Avatar className="ms-auto" size="sm">
          <AvatarFallback className="text-foreground">AS</AvatarFallback>
        </Avatar>
      </FlowCardFooter>
    </FlowCard>
  ),
})
