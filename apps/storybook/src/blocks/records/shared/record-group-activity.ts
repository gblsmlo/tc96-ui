import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import { withTexts } from '@tc96/core/texts'
import type { ActivityDefinition } from '@tc96/patterns'
import type { RecordGroupActivityProps } from '@tc96/blocks/records/shared/record-group/record-group-activity'
import { emailActivitySchema } from '@tc96/blocks/records/shared/record-single/schemas'
import { fn } from 'storybook/test'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  type PageArgs,
  useRecordSingle,
} from './record-single/record-single-story.tsx'

const gabriel = {
  id: 'gabriel',
  imageUrl: avatarUrl('Gabriel Melo'),
  kind: 'person',
  label: 'Gabriel Melo',
} as const

const ana = {
  id: 'ana',
  imageUrl: avatarUrl('Ana Souza'),
  kind: 'person',
  label: 'Ana Souza',
} as const

type ActivityArgs = RecordGroupActivityProps<ActivityDefinition>

/** The activity of one task, for any story that shows a `RecordGroupActivity`. */
export const recordGroupActivityArgs: ActivityArgs = {
  entries: [
    {
      actor: gabriel,
      at: '2026-12-05T15:23:00.000Z',
      id: 'canceled',
      kind: 'action',
      object: 'Cancelado',
      preposition: 'para',
      subject: 'Status',
      verb: 'alterou',
    },
    {
      actor: gabriel,
      at: '2026-12-05T15:20:00.000Z',
      body: 'As partes fecharam acordo. Não vamos mais recorrer.',
      id: 'settled',
      kind: 'comment',
    },
    {
      at: '2026-12-04T13:10:00.000Z',
      body: 'Segue o acordo assinado pelas duas partes.',
      connector: 'email',
      id: 'agreement',
      kind: 'connector',
      object: 'Acordo assinado, de Rafael Nunes',
      state: 'answered',
      verb: 'recebeu',
    },
    {
      actor: ana,
      at: '2026-11-27T14:00:00.000Z',
      body: 'A sentença negou só as horas extras. O recurso trata apenas delas?',
      id: 'scope',
      kind: 'comment',
      replies: [
        {
          actor: gabriel,
          at: '2026-11-27T14:25:00.000Z',
          body: 'Sim, o restante fica como está.',
          id: 'scope-reply',
          kind: 'comment',
          verb: 'respondeu',
        },
      ],
    },
    {
      actor: gabriel,
      at: '2026-11-23T01:34:00.000Z',
      id: 'created',
      kind: 'action',
      verb: 'criou a tarefa',
    },
  ],
  labels: recordSingleLabels,
  locale: 'pt-BR',
  now: new Date('2026-12-05T18:00:00.000Z'),
  onComment: fn(),
  onReply: fn(),
  people: [gabriel, ana],
  timeZone: 'America/Sao_Paulo',
  schema: withTexts(emailActivitySchema, recordSingleContact1Texts.activity),
  viewer: {
    id: gabriel.id,
    imageUrl: gabriel.imageUrl,
    name: gabriel.label,
  },
}

/** Keeps the entries, the filters, the comments and the answers in state, as an app would keep them in its data. */
export function useRecordGroupActivity<P extends Partial<ActivityArgs>>(
  args: P,
) {
  const page = useRecordSingle({
    activities: args.entries,
    now: args.now,
    onActivityLoadMore: args.onLoadMore,
    onActivityValueChange: args.onValueChange,
    onComment: args.onComment,
    onReply: args.onReply,
    schemas: args.schema && {
      activity: args.schema,
      groups: {},
      properties: { properties: [] },
    },
    viewer: args.viewer,
  } as PageArgs)

  return {
    ...args,
    entries: page.activities ?? [],
    onComment: page.onComment,
    onLoadMore: page.onActivityLoadMore,
    onReply: page.onReply,
    onValueChange: page.onActivityValueChange,
    value: page.activityValue,
  }
}
