'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  LegalDateField,
  LegalNumberCell,
  LegalPeopleField,
  LegalTextField,
  LegalTitleCell,
} from '../shared/legal-cells'
import { legalDefaultOptions, legalIcons } from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal3Definition } from './legal-3-definition'

export const legal3Parts = defineCollectionParts<
  typeof legal3Definition,
  LegalPartsOptions
>(legal3Definition, {
  cells: {
    title: LegalTitleCell,
    lawsuit: ({ record }) => <LegalTextField value={record.lawsuitTitle} />,
    number: LegalNumberCell,
    tribunal: ({ record }) => <LegalTextField value={record.tribunal} />,
    availableOn: ({ labels, locale, record, texts, timeZone }) => (
      <LegalDateField
        label={labels.columns.availableOn}
        locale={locale}
        texts={texts}
        timeZone={timeZone}
        value={record.availableOn}
      />
    ),
    excerpt: ({ record }) => <LegalTextField value={record.excerpt} />,
    lawyers: ({ labels, record }) => (
      <LegalPeopleField label={labels.columns.lawyers} names={record.lawyers} />
    ),
    wait: ({ record }) => <LegalTextField value={record.wait} />,
  },
  icons: legalIcons,
  options: legalDefaultOptions,
})
