import { recordSingleIcons } from '@tc96/blocks/records/shared/record-single/icons'
import { RecordGroupItem } from '@tc96/patterns/record-group/composition/record-group-item/record-group-item'
import { paymentReferences } from './record-single-finance-2.ts'

/** What a payment paid: a link to each entry and one to their contract. */
export function PaymentReferences() {
  return (
    <ul aria-label="Referente a">
      {paymentReferences.map(({ href, icon, id, title }) => {
        const Icon = recordSingleIcons[icon]
        return (
          <li key={id}>
            <RecordGroupItem
              href={href}
              leading={<Icon aria-hidden="true" />}
              title={title}
            />
          </li>
        )
      })}
    </ul>
  )
}
