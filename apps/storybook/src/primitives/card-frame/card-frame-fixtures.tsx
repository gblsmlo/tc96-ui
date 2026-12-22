import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from '@tc96/primitives/card'
import type { ComponentProps, ReactNode } from 'react'
import { SampleCard } from '../card/card-fixtures.tsx'

type CardFrameProps = ComponentProps<typeof CardFrame>

export const frameTitle = 'Frame title'
export const frameDescription = 'A sentence about the cards below.'

const members = [
  { email: 'ana.souza@northwind.example', name: 'Ana Souza', role: 'Owner' },
  { email: 'bruno.lima@northwind.example', name: 'Bruno Lima', role: 'Admin' },
  { email: 'carla.reis@northwind.example', name: 'Carla Reis', role: 'Member' },
]

interface SampleFrameParts {
  action?: boolean
  children: ReactNode
  withFooter?: boolean
}

const composeFrame = (
  props: CardFrameProps,
  { action = true, children, withFooter = true }: SampleFrameParts,
) => (
  <CardFrame {...props}>
    <CardFrameHeader>
      <CardFrameTitle>{frameTitle}</CardFrameTitle>
      <CardFrameDescription>{frameDescription}</CardFrameDescription>
      {action ? (
        <CardFrameAction>
          <Button size="sm" variant="outline">
            Add
          </Button>
        </CardFrameAction>
      ) : null}
    </CardFrameHeader>
    {children}
    {withFooter ? (
      <CardFrameFooter>
        <p className="text-muted-foreground text-sm">
          A note about every card in the frame.
        </p>
      </CardFrameFooter>
    ) : null}
  </CardFrame>
)

export const SampleFrame = (props: CardFrameProps) =>
  composeFrame(props, { children: <SampleCard /> })

export const FrameWithoutAction = (props: CardFrameProps) =>
  composeFrame(props, { action: false, children: <SampleCard /> })

export const FrameWithoutFooter = (props: CardFrameProps) =>
  composeFrame(props, { children: <SampleCard />, withFooter: false })

export const FrameWithStackedCards = (props: CardFrameProps) =>
  composeFrame(props, {
    children: (
      <>
        <Card data-testid="first-card">
          <CardPanel>
            <p className="text-sm">The first card holds one group.</p>
          </CardPanel>
        </Card>
        <Card data-testid="second-card">
          <CardPanel>
            <p className="text-sm">The second card holds another group.</p>
          </CardPanel>
        </Card>
      </>
    ),
  })

export const FrameWithMemberList = (props: CardFrameProps) => (
  <section aria-labelledby="team-members-title">
    <CardFrame {...props}>
      <CardFrameHeader>
        <CardFrameTitle
          id="team-members-title"
          render={(titleProps) => <h2 {...titleProps} />}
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
        <CardPanel>
          <ul className="flex flex-col gap-4">
            {members.map(({ email, name, role }) => (
              <li
                className="flex items-center justify-between gap-4"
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
)
