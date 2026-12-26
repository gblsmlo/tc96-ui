import { ContactDealsCard } from '../shared/contact-deals-card'
import { defaultCrmWidget5Labels } from './labels'
import type { CrmWidget5Props } from './types'

/** Contact summary card with an avatar, name, email, a stats strip and a list of items with formatted amounts. It shows its skeleton while there is no contact and no error, so a missing contact reads as loading. */
export function CrmWidget5({ labels, ...props }: Readonly<CrmWidget5Props>) {
  return (
    <ContactDealsCard
      {...props}
      labels={{ ...defaultCrmWidget5Labels, ...labels }}
    />
  )
}
