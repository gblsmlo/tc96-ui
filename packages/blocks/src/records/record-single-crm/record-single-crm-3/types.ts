import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { CrmRecordProps } from '../shared/types'
import type { RecordSingleCrm3Schemas } from './schema-ui'

/** Texts of `RecordSingleCrm3`, with English defaults. */
export interface RecordSingleCrm3Labels extends RecordSingleHeadingLabels {
  /** Command under the list of companies that creates one. */
  newCompany: string
  /** Accessible name of the link icon after the company, from its name. */
  openWebsite: (name: string) => string
}

/** Props of `RecordSingleCrm3`. */
export interface RecordSingleCrm3Props extends CrmRecordProps<
  RecordSingleCrm3Schemas,
  RecordSingleCrm3Labels
> {
  /** The website of a company, from its option value: an `http` address opens in a new tab and a path of the app through `renderLink`. Without an address the property has no link icon. */
  companyHref?: (company: string) => string | undefined
  /** Called with the searched text by the command under the list of companies; without it there is no command. */
  onCompanyCreate?: (name: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm3Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: the relationship with the person: the interactions, what is open and the last contact, with the main command, such as `CrmWidget8`. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
