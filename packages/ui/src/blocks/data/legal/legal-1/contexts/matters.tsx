import {
  BookmarkSimpleIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarDotsIcon,
  HashIcon,
  ScalesIcon,
  SignpostIcon,
  StackIcon,
  TagIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Legal1ArchivedMark,
  Legal1NumberField,
  Legal1OwnerField,
  Legal1PeopleField,
  Legal1StageField,
  Legal1TagsField,
  Legal1TextField,
  Legal1ToneTextField,
} from '../legal-1-fields'
import { legal1MatterKinds } from '../legal-1-options'
import type {
  Legal1Matter,
  Legal1MatterColumnId,
  Legal1MatterSort,
  Legal1MatterView,
} from '../types'
import {
  type Legal1Definition,
  type Legal1StageOption,
  legal1Field,
} from './definition'

const field = legal1Field<Legal1Matter>

const stagesForMatter = (
  item: Legal1Matter,
  stages: readonly Legal1StageOption[],
) => stages.filter((phase) => !phase.kind || phase.kind === item.kind)

export const legal1MatterColumns: readonly Legal1MatterColumnId[] = [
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

export const legal1MatterViews: readonly Legal1MatterView[] = [
  'all',
  'matter',
  'lawsuit',
]

export const legal1MatterDefinition: Legal1Definition<
  Legal1Matter,
  Legal1MatterColumnId,
  Legal1MatterView,
  Legal1MatterSort
> = {
  columns: legal1MatterColumns,
  context: 'matters',
  create: (labels, view) =>
    view === 'all'
      ? {
          accessibleName: labels.createMatterName,
          label: labels.contexts.matters.create,
          options: legal1MatterKinds.map((id) => ({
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
        <Legal1TextField value={item.area ? labels.areas[item.area] : null} />
      ),
    ),
    clients: field(
      UsersIcon,
      220,
      (item) => item.clients,
      (item, _, label) => (
        <Legal1PeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    court: field(
      BuildingsIcon,
      200,
      (item) => item.court,
      (item) => <Legal1TextField value={item.court} />,
    ),
    deadline: field(
      CalendarDotsIcon,
      170,
      (item) => item.nextDeadline?.label ?? null,
      (item) => <Legal1ToneTextField value={item.nextDeadline} />,
    ),
    instance: field(
      BriefcaseIcon,
      140,
      (item) => item.instance,
      (item) => <Legal1TextField value={item.instance} />,
    ),
    kind: field(
      BookmarkSimpleIcon,
      130,
      (item) => item.kind,
      (item, { labels }) => (
        <Legal1TextField value={labels.matterKinds[item.kind]} />
      ),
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
    owner: field(
      UserIcon,
      190,
      (item) => item.ownerId,
      (item, context, label) => (
        <Legal1OwnerField
          context={context}
          label={label}
          record={item}
          value={item.ownerId}
        />
      ),
      { interactive: true, skeleton: 'avatar' },
    ),
    phase: field(
      SignpostIcon,
      180,
      (item) => item.phaseId,
      (item, context, label) => (
        <Legal1StageField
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
        <Legal1TextField value={item.pole ? labels.poles[item.pole] : null} />
      ),
    ),
    tags: field(
      TagIcon,
      140,
      (item) => item.tagIds,
      (item, context) => (
        <Legal1TagsField context={context} record={item} tagIds={item.tagIds} />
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
      legal1MatterKinds.map((id) => ({ id, label: labels.matterKinds[id] })),
  },
  labels: (labels) => labels.contexts.matters,
  isArchived: (item) => item.archived,
  mark: (item, context) =>
    item.archived ? (
      <Legal1ArchivedMark label={context.labels.archived} />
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
  views: legal1MatterViews,
}
