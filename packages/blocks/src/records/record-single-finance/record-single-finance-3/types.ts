import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleFinance3Schemas } from './schema-ui'

/** Texts of `RecordSingleFinance3`, with English defaults. */
export type RecordSingleFinance3Labels = RecordSingleHeadingLabels

/** Props of `RecordSingleFinance3`. */
export interface RecordSingleFinance3Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleFinance3Schemas,
        RecordSingleFinance3Labels
      >,
      'description'
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'>,
    RecordSingleNotesProps {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleFinance3Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: the balance in custody and how it changed, with the main command, such as `FinanceWidget9`. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
