import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleFinance2Schemas } from './schema-ui'

/** Texts of `RecordSingleFinance2`, with English defaults. */
export type RecordSingleFinance2Labels = RecordSingleHeadingLabels

/** Props of `RecordSingleFinance2`. */
export interface RecordSingleFinance2Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleFinance2Schemas,
        RecordSingleFinance2Labels
      >,
      'description'
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'>,
    RecordSingleNotesProps {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleFinance2Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: how the amount splits between what arrives and the fee, with links to the entries it pays and to their contract, such as `FinanceWidget4` with the links as `children`. Keep the links after a refund. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
