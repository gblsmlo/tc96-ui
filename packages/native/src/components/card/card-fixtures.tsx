import { Button } from '../button'
import { Text } from '../text'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  type CardProps,
  CardTitle,
} from './card'

interface SampleCardProps extends CardProps {
  action?: boolean
  footer?: 'actions' | 'none' | 'note'
  panel?: boolean
  separators?: boolean
}

export const SampleCard = ({
  action = false,
  footer = 'note',
  panel = true,
  separators = false,
  ...props
}: SampleCardProps) => (
  <Card {...props}>
    <CardHeader className={separators ? 'border-b' : undefined}>
      <CardTitle>Card title</CardTitle>
      <CardDescription>A sentence about what the card holds.</CardDescription>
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
        <Text foreground="inherit" size="sm">
          The panel holds the main content of the card.
        </Text>
      </CardPanel>
    ) : null}
    {footer === 'note' ? (
      <CardFooter className={separators ? 'border-t' : undefined}>
        <Text className="shrink" foreground="muted" size="sm">
          A note or the actions that apply to the card.
        </Text>
      </CardFooter>
    ) : null}
    {footer === 'actions' ? (
      <CardFooter className="justify-end gap-2">
        <Button size="sm" variant="ghost">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    ) : null}
  </Card>
)
