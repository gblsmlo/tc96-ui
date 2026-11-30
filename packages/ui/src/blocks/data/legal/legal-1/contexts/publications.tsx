import {
  BuildingsIcon,
  CalendarBlankIcon,
  GavelIcon,
  HashIcon,
  HourglassIcon,
  QuotesIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Legal1DateField,
  Legal1NumberField,
  Legal1PeopleField,
  Legal1TextField,
} from '../legal-1-fields'
import type {
  Legal1Publication,
  Legal1PublicationColumnId,
  Legal1PublicationSort,
  Legal1PublicationView,
} from '../types'
import { type Legal1Definition, legal1Field } from './definition'

const field = legal1Field<Legal1Publication>

export const legal1PublicationColumns: readonly Legal1PublicationColumnId[] = [
  'title',
  'lawsuit',
  'number',
  'tribunal',
  'availableOn',
  'excerpt',
  'lawyers',
  'wait',
]

export const legal1PublicationViews: readonly Legal1PublicationView[] = [
  'all',
  'unlinked',
  'linked',
]

export const legal1PublicationDefinition: Legal1Definition<
  Legal1Publication,
  Legal1PublicationColumnId,
  Legal1PublicationView,
  Legal1PublicationSort
> = {
  columns: legal1PublicationColumns,
  context: 'publications',
  defaultVisibleColumns: ['title', 'lawsuit', 'number'],
  fields: {
    availableOn: field(
      CalendarBlankIcon,
      150,
      (item) => item.availableOn,
      (item, context, label) => (
        <Legal1DateField
          context={context}
          label={label}
          value={item.availableOn}
        />
      ),
    ),
    excerpt: field(
      QuotesIcon,
      320,
      (item) => item.excerpt,
      (item) => <Legal1TextField value={item.excerpt} />,
    ),
    lawsuit: field(
      GavelIcon,
      260,
      (item) => item.lawsuitTitle,
      (item) => <Legal1TextField value={item.lawsuitTitle} />,
    ),
    lawyers: field(
      UsersIcon,
      200,
      (item) => item.lawyers,
      (item, _, label) => (
        <Legal1PeopleField label={label} names={item.lawyers} />
      ),
      { skeleton: 'avatar' },
    ),
    number: field(
      HashIcon,
      260,
      (item) => item.number,
      (item, context, label) => (
        <Legal1NumberField
          context={context}
          label={label}
          value={item.number}
        />
      ),
      { interactive: true },
    ),
    tribunal: field(
      BuildingsIcon,
      140,
      (item) => item.tribunal,
      (item) => <Legal1TextField value={item.tribunal} />,
    ),
    wait: field(
      HourglassIcon,
      130,
      (item) => item.wait,
      (item) => <Legal1TextField value={item.wait} />,
    ),
  },
  labels: (labels) => labels.contexts.publications,
  settingsColumns: [
    'lawsuit',
    'number',
    'tribunal',
    'availableOn',
    'wait',
    'excerpt',
    'lawyers',
  ],
  sorts: ['oldest', 'newest'],
  views: legal1PublicationViews,
}
