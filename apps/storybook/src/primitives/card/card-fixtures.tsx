import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  cardDensities,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import type { ComponentProps, ReactNode } from 'react'

type CardProps = ComponentProps<typeof Card>

export const cardTitle = 'Card title'
export const cardDescription = 'A sentence about what the card holds.'
const content = 'The panel holds the main content of the card.'
const footer = 'A note or the actions that apply to the card.'

export const CardCanvas = ({ children }: Readonly<{ children: ReactNode }>) => (
  <div className="w-md max-w-full">{children}</div>
)

interface SampleCardParts {
  action?: boolean
  footerActions?: boolean
  panel?: boolean
  separators?: boolean
  withFooter?: boolean
}

const composeCard = (
  props: CardProps,
  {
    action = false,
    footerActions = false,
    panel = true,
    separators = false,
    withFooter = true,
  }: SampleCardParts = {},
) => (
  <Card {...props}>
    <CardHeader className={separators ? 'border-b' : undefined}>
      <CardTitle id="card-title">{cardTitle}</CardTitle>
      <CardDescription>{cardDescription}</CardDescription>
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
    {withFooter ? (
      footerActions ? (
        <CardFooter className="justify-end gap-2">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
        </CardFooter>
      ) : (
        <CardFooter className={separators ? 'border-t' : undefined}>
          <p className="text-muted-foreground text-sm">{footer}</p>
        </CardFooter>
      )
    ) : null}
  </Card>
)

export const CardDensityRow = () => (
  <div className="flex flex-col gap-3">
    {cardDensities.map((density) => (
      <Card data-testid={density} density={density} key={density}>
        <CardPanel>
          <p data-testid={`${density}-content`}>{content}</p>
        </CardPanel>
      </Card>
    ))}
  </div>
)

export const NestedCards = () => (
  <Card data-testid="outer" density="compact">
    <CardPanel>
      <Card data-testid="inner">
        <CardPanel>
          <p data-testid="inner-content">A card inside another card.</p>
        </CardPanel>
      </Card>
    </CardPanel>
  </Card>
)

export const SampleCard = (props: CardProps) => composeCard(props)

export const CardWithAction = (props: CardProps) =>
  composeCard(props, { action: true })

export const CardWithSeparators = (props: CardProps) =>
  composeCard(props, { separators: true })

export const CardWithoutPanel = (props: CardProps) =>
  composeCard(props, { panel: false })

export const CardWithoutFooter = (props: CardProps) =>
  composeCard(props, { withFooter: false })

export const CardWithFooterActions = (props: CardProps) =>
  composeCard(props, { footerActions: true })

export const CardWithHeaderAndFooterActions = (props: CardProps) =>
  composeCard(props, { action: true, footerActions: true })
