import {
  DotsThreeIcon,
  EnvelopeSimpleIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  FlowCard,
  FlowCardAction,
  FlowCardBody,
  FlowCardDescription,
  FlowCardFooter,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardMedia,
  type FlowCardProps,
  FlowCardTitle,
  StatusBadge,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Meter } from '@tc96/primitives/meter'

export const CardFrame: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)

export const StepCard = (props: Readonly<FlowCardProps>) => (
  <FlowCard {...props}>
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
)

export const RunCard = (props: Readonly<FlowCardProps>) => (
  <FlowCard {...props}>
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
)
