import { ContactProposalCard } from '../shared/contact-proposal-card'
import type { CrmWidget6Props } from './types'

/** Contact summary card with an avatar, name, email and an optional alert badge, then a stats strip, a list of items with formatted amounts and a button under them. It shows its skeleton while there is no contact and no error, so a missing contact reads as loading. */
export function CrmWidget6(props: Readonly<CrmWidget6Props>) {
  return <ContactProposalCard {...props} />
}
