import { ChatCircleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import type { ReactNode } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { ContactDealsCard } from './contact-deals-card'
import { defaultContactProposalLabels } from './contact-proposal-labels'
import type { ContactDealsAlign, ContactProposalProps } from './types'

/** `ContactDealsCard` with an optional alert badge in the top corner and a button under the deals. */
export function ContactProposalCard({
  actionIcon = <ChatCircleIcon />,
  contact,
  labels: labelsProp,
  onAction,
  ...props
}: Readonly<
  ContactProposalProps & { align?: ContactDealsAlign; contactMenu?: ReactNode }
>) {
  const labels = { ...defaultContactProposalLabels, ...labelsProp }

  return (
    <ContactDealsCard
      {...props}
      action={
        <Button onClick={onAction}>
          {actionIcon}
          {labels.action}
        </Button>
      }
      contact={contact}
      contactBadge={
        contact?.alert ? <CardBadge tone="warning" {...contact.alert} /> : null
      }
      labels={labels}
    />
  )
}
