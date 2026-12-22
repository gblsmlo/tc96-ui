import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { stateSchemaOptions } from '../../shared/options'

export const recordPropertiesLeads1Schema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: stateSchemaOptions(['open', 'won', 'lost']),
    },
    { icon: 'phase', id: 'stage', kind: 'select', label: propertyLabels.stage },
    {
      icon: 'amount',
      id: 'amount',
      kind: 'text',
      label: propertyLabels.amount,
    },
    {
      icon: 'link',
      id: 'origin',
      kind: 'select',
      label: 'Origem',
      options: [
        { label: 'Indicação', value: 'referral' },
        { label: 'Site', value: 'website' },
        { label: 'Redes sociais', value: 'social-media' },
        { label: 'Anúncios pagos', value: 'paid-ads' },
        { label: 'Evento', value: 'event' },
        { label: 'Cliente atual', value: 'existing-client' },
        { label: 'Outro', value: 'other' },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
    {
      icon: 'schedule',
      id: 'createdAt',
      kind: 'date',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
  ],
})

export type RecordPropertiesLeads1Schema = typeof recordPropertiesLeads1Schema
