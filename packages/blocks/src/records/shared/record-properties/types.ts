import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import type { RecordPropertiesProps } from '@tc96/patterns/records/record-properties/core'

export type DomainRecordPropertiesProps<S extends RecordPropertiesDefinition> =
  Omit<RecordPropertiesProps<S>, 'schema' | 'variant'> & {
    /** The schema with the app's own texts, properties or options; defaults to the block's schema. */
    schema?: S
  }
