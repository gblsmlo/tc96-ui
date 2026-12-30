import { DotsThreeIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react'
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
  subcomponents: {
    FlowCardAction,
    FlowCardBody,
    FlowCardDescription,
    FlowCardFooter,
    FlowCardHeader,
    FlowCardHeading,
    FlowCardMedia,
    FlowCardTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Card',
})

export const Default = meta.story()
