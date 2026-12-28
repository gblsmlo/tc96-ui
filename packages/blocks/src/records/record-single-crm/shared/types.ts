import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleSchemas,
} from '../../shared/record-single/types'

/** Props of a page of a sale. */
export interface CrmRecordProps<
  S extends RecordSingleSchemas,
  Labels extends RecordSingleHeadingLabels = RecordSingleHeadingLabels,
>
  extends
    Omit<RecordSingleProps<S, Labels>, 'description'>,
    RecordSingleHeadingProps,
    RecordSingleNotesProps {}
