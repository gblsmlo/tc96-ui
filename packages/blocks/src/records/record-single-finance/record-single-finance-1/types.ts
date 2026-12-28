import type { RecordPropertyIdOf } from '@tc96/patterns/properties/core'
import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { PropertyAccess } from '../shared/fitted-properties'
import type { RecordSingleFinance1Schemas } from './schema-ui'

/** Texts of `RecordSingleFinance1`, with English defaults. */
export interface RecordSingleFinance1Labels extends RecordSingleHeadingLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** The properties the user may not see or change in one entry, by id; one left out can be changed when the page has `onPropertiesChange`. */
export type RecordSingleFinance1PropertyAccess = {
  readonly [
    Id in RecordPropertyIdOf<RecordSingleFinance1Schemas['properties']>
  ]?: PropertyAccess
}

/** Props of `RecordSingleFinance1`. */
export interface RecordSingleFinance1Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleFinance1Schemas,
        RecordSingleFinance1Labels
      >,
      'description'
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'>,
    RecordSingleNotesProps {
  /** Called with the group, the item and the command chosen in the menu at the end of its row: `installments` has `settle`, `contact`, `issueCharge`, `reissueCharge`, `receipt` and `reverse`, and `documents` has `download`, `rename`, `pin`, `unpin` and `delete`. The `actions` of an item list the ones it has; without this callback no row has a menu. */
  onItemAction?: (
    group: 'documents' | 'installments',
    id: string,
    action: string,
  ) => void
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** Locks or hides properties of this entry one by one, such as the category of a transfer or the amount of a court release. */
  propertyAccess?: RecordSingleFinance1PropertyAccess
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleFinance1Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: the money of the entry and of its installments, with the main command, such as `FinanceWidget3`. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
