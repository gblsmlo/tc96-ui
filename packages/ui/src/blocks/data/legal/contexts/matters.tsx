import {
  BriefcaseIcon,
  BuildingsIcon,
  HashIcon,
  ScalesIcon,
  StackIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import {
  LegalArchivedMark,
  LegalNumberField,
  LegalOwnerField,
  LegalPeopleField,
  LegalStageField,
  LegalTagsField,
  LegalTextField,
  LegalToneTextField,
} from '../legal-fields'
import { legalMatterKinds } from '../legal-options'
import type {
  LegalMatter,
  LegalMatterColumnId,
  LegalMatterSort,
  LegalMatterView,
} from '../types'
import {
  type LegalDefinition,
  type LegalStageOption,
  legalField,
} from './definition'

const field = legalField<LegalMatter>

const stagesForMatter = (
  item: LegalMatter,
  stages: readonly LegalStageOption[],
) => stages.filter((phase) => !phase.kind || phase.kind === item.kind)

export const legalMatterColumns: readonly LegalMatterColumnId[] = [
  'title',
  'kind',
  'number',
  'phase',
  'clients',
  'owner',
  'deadline',
  'area',
  'court',
  'instance',
  'pole',
  'tags',
]

export const legalMatterViews: readonly LegalMatterView[] = [
  'all',
  'matter',
  'lawsuit',
]

export const legalMatterDefinition: LegalDefinition<
  LegalMatter,
  LegalMatterColumnId,
  LegalMatterView,
  LegalMatterSort
> = {
  columns: legalMatterColumns,
  context: 'matters',
  create: (labels, view) =>
    view === 'all'
      ? {
          accessibleName: labels.createMatterName,
          label: labels.contexts.matters.create,
          options: legalMatterKinds.map((id) => ({
            description: labels.matterKindHints[id],
            id,
            label: labels.matterKinds[id],
          })),
        }
      : { kind: view, label: labels.createMatterKinds[view] },
  defaultVisibleColumns: [
    'title',
    'kind',
    'number',
    'phase',
    'clients',
    'owner',
  ],
  fields: {
    area: field(
      StackIcon,
      150,
      (item) => item.area,
      (item, { labels }) => (
        <LegalTextField value={item.area ? labels.areas[item.area] : null} />
      ),
    ),
    clients: field(
      propertyIcons.client,
      220,
      (item) => item.clients,
      (item, _, label) => (
        <LegalPeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    court: field(
      BuildingsIcon,
      200,
      (item) => item.court,
      (item) => <LegalTextField value={item.court} />,
    ),
    deadline: field(
      propertyIcons.date,
      170,
      (item) => item.nextDeadline?.label ?? null,
      (item) => <LegalToneTextField value={item.nextDeadline} />,
    ),
    instance: field(
      BriefcaseIcon,
      140,
      (item) => item.instance,
      (item) => <LegalTextField value={item.instance} />,
    ),
    kind: field(
      propertyIcons.type,
      130,
      (item) => item.kind,
      (item, { labels }) => (
        <LegalTextField value={labels.matterKinds[item.kind]} />
      ),
    ),
    number: field(
      HashIcon,
      260,
      (item) => item.number,
      (item, context, label) => (
        <LegalNumberField context={context} label={label} value={item.number} />
      ),
      { interactive: true },
    ),
    owner: field(
      propertyIcons.person,
      190,
      (item) => item.ownerId,
      (item, context, label) => (
        <LegalOwnerField
          context={context}
          label={label}
          record={item}
          value={item.ownerId}
        />
      ),
      { interactive: true, skeleton: 'avatar' },
    ),
    phase: field(
      propertyIcons.phase,
      180,
      (item) => item.phaseId,
      (item, context, label) => (
        <LegalStageField
          context={context}
          label={label}
          options={stagesForMatter(item, context.stages)}
          record={item}
          value={item.phaseId}
        />
      ),
      { interactive: true },
    ),
    pole: field(
      ScalesIcon,
      150,
      (item) => item.pole,
      (item, { labels }) => (
        <LegalTextField value={item.pole ? labels.poles[item.pole] : null} />
      ),
    ),
    tags: field(
      propertyIcons.tags,
      140,
      (item) => item.tagIds,
      (item, context) => (
        <LegalTagsField context={context} record={item} tagIds={item.tagIds} />
      ),
      { interactive: true },
    ),
  },
  getOwnerId: (item) => item.ownerId,
  getStageId: (item) => item.phaseId,
  kind: {
    column: 'kind',
    getKind: (item) => item.kind,
    options: (labels) =>
      legalMatterKinds.map((id) => ({ id, label: labels.matterKinds[id] })),
  },
  labels: (labels) => labels.contexts.matters,
  isArchived: (item) => item.archived,
  mark: (item, context) =>
    item.archived ? (
      <LegalArchivedMark label={context.labels.archived} />
    ) : null,
  settingsColumns: [
    'kind',
    'number',
    'phase',
    'deadline',
    'area',
    'court',
    'instance',
    'pole',
    'clients',
    'owner',
    'tags',
  ],
  sorts: ['title', 'phase', 'owner'],
  stageColumn: 'phase',
  stages: ({ phases }) =>
    phases.map(({ group, id, kind, label }) => ({ group, id, kind, label })),
  stagesForRecord: stagesForMatter,
  stagesForView: (view, stages) =>
    view === 'all'
      ? [...stages]
      : stages.filter((phase) => !phase.kind || phase.kind === view),
  views: legalMatterViews,
}
