'use client'

import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { CrmContactName, CrmContactText } from '../shared/crm-contact-cells'
import type { crm1Definition } from './crm-1-definition'

type Crm1CellProps = CollectionCellProps<typeof crm1Definition>

/** Renders the name, with the archived mark when archived. */
export function Crm1NameCell({ record, texts }: Crm1CellProps) {
  return (
    <CrmContactName
      archived={record.archived}
      archivedLabel={texts.archived}
      name={record.name}
    />
  )
}

/** Renders the email of a person, copyable, or `texts.noEmail`. */
export function Crm1EmailCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.email}
      copyLabel={texts.copyEmail}
      fallback={texts.noEmail}
      value={record.email}
    />
  )
}

/** Renders the company of a person, or `texts.noCompany`. */
export function Crm1CompanyCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.company}
      fallback={texts.noCompany}
      value={record.company}
    />
  )
}

/** Renders the phone of a person, copyable, or `texts.noPhone`. */
export function Crm1PhoneCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.phone}
      copyLabel={texts.copyPhone}
      fallback={texts.noPhone}
      value={record.phone}
    />
  )
}

/** Renders the job title of a person, or `texts.noJobTitle`. */
export function Crm1JobTitleCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.jobTitle}
      fallback={texts.noJobTitle}
      value={record.jobTitle}
    />
  )
}

/** Renders the LinkedIn address of a person, copyable, or `texts.noLinkedin`. */
export function Crm1LinkedinCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.linkedin}
      copyLabel={texts.copyLinkedin}
      fallback={texts.noLinkedin}
      value={record.linkedin}
    />
  )
}

/** Renders the CPF of a person, copyable, or `texts.noDocument`. */
export function Crm1DocumentCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.document}
      copyLabel={texts.copyDocument}
      fallback={texts.noDocument}
      value={record.document}
    />
  )
}
