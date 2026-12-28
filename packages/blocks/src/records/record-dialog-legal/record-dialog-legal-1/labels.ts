import { propertyLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogLegal1Labels } from './types'

export const defaultRecordDialogLegal1Labels: RecordDialogLegal1Labels = {
  back: 'Back',
  cancel: 'Cancel',
  creatable: {
    create: (value) => `Add "${value}"`,
    createEmpty: 'Type to add',
    empty: 'No results.',
    search: 'Search or add',
  },
  failed: 'Could not save.',
  fields: {
    action: { fallback: 'Add action', label: 'Action' },
    client: { fallback: 'Choose contact', label: 'Client' },
    contract: { fallback: 'Link contract', label: 'Contract' },
    description: {
      fallback: 'Add a description',
      label: 'Description',
    },
    division: { fallback: 'Add court division', label: 'Court division' },
    instance: { fallback: 'Choose instance', label: 'Instance' },
    monitor: { fallback: '', label: 'Court monitoring' },
    number: { fallback: 'Add number', label: 'Number' },
    owner: { fallback: 'Choose owner', label: propertyLabels.owner },
    phase: { fallback: 'Choose phase', label: 'Phase' },
    pole: { fallback: 'Choose side', label: 'Side' },
    subject: { fallback: 'Add subject', label: 'Subject' },
    title: { fallback: 'Title', label: 'Title' },
    tribunal: { fallback: 'Add court', label: 'Court' },
    venue: { fallback: 'Add venue', label: 'Venue' },
  },
  forms: {
    lawsuit: {
      createTitle: 'New lawsuit',
      editTitle: 'Edit lawsuit',
      saving: 'Creating',
      submit: 'Create lawsuit',
      submitEdit: 'Save',
      titleAncestor: 'Lawsuits',
      titlePlaceholder: 'Give the lawsuit a title',
    },
    matter: {
      createTitle: 'New matter',
      editTitle: 'Edit matter',
      saving: 'Creating',
      submit: 'Create matter',
      submitEdit: 'Save',
      titleAncestor: 'Matters',
      titlePlaceholder: 'Give the matter a title',
    },
    number: {
      createTitle: 'New lawsuit',
      editTitle: 'Edit lawsuit',
      saving: 'Creating',
      submit: 'Create lawsuit',
      submitEdit: 'Save',
      titleAncestor: 'Lawsuits',
      titlePlaceholder: 'Give the lawsuit a title',
    },
    oab: {
      createTitle: 'Search by OAB',
      editTitle: 'Search by OAB',
      saving: 'Importing',
      submit: 'Import selected',
      submitEdit: 'Import selected',
      titleAncestor: 'New lawsuit',
    },
    origin: {
      createTitle: 'New lawsuit',
      editTitle: 'New lawsuit',
      saving: 'Searching',
      submit: 'Continue',
      submitEdit: 'Continue',
      titleAncestor: 'Lawsuits',
    },
  },
  instances: {
    first: '1st instance',
    other: 'Other',
    second: '2nd instance',
    stf: 'STF',
    superior: 'Higher court',
  },
  monitorHint: 'Enter a valid number to monitor.',
  oab: {
    button: 'Search',
    close: 'Close',
    columns: {
      class: 'Class',
      court: 'Court',
      lastPublication: 'Last publication',
      number: 'Number',
      organ: 'Court body',
      publications: 'Publications',
      state: 'Status',
    },
    empty: 'No lawsuits with a DJEN publication for this OAB.',
    error: 'Could not search right now. Try again.',
    heading: (oab, when, lawyer) =>
      lawyer
        ? `Result for ${lawyer}, OAB ${oab}, on ${when}`
        : `Result for OAB ${oab} on ${when}`,
    import: 'Import selected',
    importing: 'Importing',
    loading: 'Searching publications on DJEN…',
    lawyerOab: (number, uf) => `OAB ${number}/${uf}`,
    lawyersSubtitle:
      'We will bring in the lawsuits of their OAB with at least one publication on DJEN.',
    lawyersTitle: 'Choose the lawyer',
    noLawyers: 'No lawyers with a registered OAB.',
    partial: 'Partial result: the 2,000 most recent publications.',
    searching: 'Searching',
    select: (number) => `Select ${number}`,
    selectColumn: 'Selection',
    states: {
      existing: 'Already existed',
      failed: 'The import failed. Try again.',
      imported: 'Imported',
      none: '—',
      queued: 'Queued',
      workspace: 'Already in the workspace',
    },
  },
  origin: {
    continue: 'Continue',
    help: 'We look up the data on DJEN, DataJud and at the court.',
    numberLabel: 'Lawsuit number',
    numberPlaceholder: '0000000-00.0000.0.00.0000',
    open: 'Open lawsuit',
    options: {
      manual: {
        description: 'Without searching the court.',
        title: 'Fill in by hand',
      },
      matter: {
        description: 'Creates a matter, without a number.',
        title: 'Not filed yet',
      },
      oab: {
        description: 'Imports several lawsuits at once.',
        title: 'Search by OAB',
      },
    },
  },
  parties: {
    heading: 'Parties from DJEN',
    lawyer: (name, number, uf) => `${name} (OAB ${number}/${uf})`,
    newPerson: 'New person',
    poleLabel: 'Side',
    remove: 'Remove',
    roleLabel: 'Role',
    roles: { client: 'Client', opposing: 'Opposing party' },
  },
  partyPoles: {
    defendant: 'Defendant side',
    plaintiff: 'Plaintiff side',
    third_party: 'Third party',
  },
  poles: { defendant: 'Defendant', plaintiff: 'Plaintiff' },
  sections: {
    lawsuit: {
      description: 'Number, action and where the lawsuit runs',
      title: 'Lawsuit',
    },
    matter: {
      description: 'Contract, owner and phase of the matter',
      title: 'Matter',
    },
    office: {
      description: 'Who follows the lawsuit at the firm',
      title: 'Firm',
    },
    party: {
      description: 'No parties yet',
      title: 'Parties',
    },
  },
  sources: {
    failed: (source) =>
      `${source} did not respond. Fill it in by hand or try again.`,
    heading: 'Lookup sources',
    names: { datajud: 'DataJud', djen: 'DJEN', tribunal: 'Court' },
    states: { done: statusLabels.done, searching: 'Searching…' },
  },
}

export function resolveRecordDialogLegal1Labels(
  labels: Partial<RecordDialogLegal1Labels> | undefined,
): RecordDialogLegal1Labels {
  const base = defaultRecordDialogLegal1Labels
  return {
    ...base,
    ...labels,
    creatable: { ...base.creatable, ...labels?.creatable },
    fields: { ...base.fields, ...labels?.fields },
    forms: { ...base.forms, ...labels?.forms },
    instances: { ...base.instances, ...labels?.instances },
    oab: {
      ...base.oab,
      ...labels?.oab,
      columns: { ...base.oab.columns, ...labels?.oab?.columns },
      states: { ...base.oab.states, ...labels?.oab?.states },
    },
    origin: {
      ...base.origin,
      ...labels?.origin,
      options: { ...base.origin.options, ...labels?.origin?.options },
    },
    parties: {
      ...base.parties,
      ...labels?.parties,
      roles: { ...base.parties.roles, ...labels?.parties?.roles },
    },
    partyPoles: { ...base.partyPoles, ...labels?.partyPoles },
    poles: { ...base.poles, ...labels?.poles },
    sections: { ...base.sections, ...labels?.sections },
    sources: {
      ...base.sources,
      ...labels?.sources,
      names: { ...base.sources.names, ...labels?.sources?.names },
      states: { ...base.sources.states, ...labels?.sources?.states },
    },
  }
}
