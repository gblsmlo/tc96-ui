import type { RecordPropertiesDefinition } from '@tc96/ui/patterns/properties/core'
import type { RecordPropertiesProps } from '@tc96/ui/patterns/record-properties/core'

export type DomainRecordPropertiesProps<S extends RecordPropertiesDefinition> =
  Omit<RecordPropertiesProps<S>, 'schema' | 'variant'>
