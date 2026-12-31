import {
  IdentificationBadgeIcon,
  StarIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  ProgressRing,
  SelectProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  memberCatalogs,
  memberPriorityOptions,
  memberRoleOptions,
  members,
  membersCollection,
  membersRules,
} from './fixtures/team-1.ts'
import {
  workload,
  workloadCollection,
  workloadRules,
} from './fixtures/team-2.ts'

type MemberCell = CollectionCellProps<typeof membersCollection>

const presenceDots = {
  away: 'bg-warning',
  offline: 'bg-muted-foreground',
  online: 'bg-success',
}

const dayText = (day: string, locale: string) =>
  formatDate(parseDayOrInstant(day) ?? new Date(day), 'date', { locale })

function MemberNameCell({ record, texts }: MemberCell) {
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <span className="relative shrink-0">
        <Avatar>
          <AvatarImage alt="" src={record.imageUrl} />
          <AvatarFallback>{getInitials(record.name)}</AvatarFallback>
        </Avatar>
        <span
          className={cn(
            'absolute -end-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-background',
            presenceDots[record.presence],
          )}
        >
          <span className="sr-only">{texts.presence[record.presence]}</span>
        </span>
      </span>
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Stack align="center" direction="row" gap="1">
          <Text
            foreground="inherit"
            leading="none"
            size="sm"
            truncate
            weight="medium"
          >
            {record.name}
          </Text>
          {record.isCurrentUser ? (
            <Text
              className="shrink-0"
              foreground="muted"
              leading="none"
              size="sm"
            >
              {texts.you}
            </Text>
          ) : null}
        </Stack>
        <Text foreground="muted" leading="none" size="sm" truncate>
          {record.email}
        </Text>
      </Stack>
    </Stack>
  )
}

function RoleCell({ labels, record }: MemberCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.role}
      options={memberRoleOptions}
      value={record.role}
      variant="plain"
    />
  )
}

function TeamCell({ record, texts }: MemberCell) {
  const { name, members: people } = record.team
  const hidden = people.slice(3)
  return (
    <Stack align="center" direction="row">
      <AvatarGroup
        aria-label={texts.teamMembers.replace('{team}', name)}
        role="group"
        size="sm"
      >
        {people.slice(0, 3).map(({ id, imageUrl, label }) => (
          <Avatar aria-label={label} key={id} role="img" title={label}>
            <AvatarImage alt="" src={imageUrl} />
            <AvatarFallback>{getInitials(label)}</AvatarFallback>
          </Avatar>
        ))}
        {hidden.length ? (
          <AvatarGroupCount
            aria-label={hidden.map(({ label }) => label).join(', ')}
            role="img"
          >
            +{hidden.length}
          </AvatarGroupCount>
        ) : null}
      </AvatarGroup>
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {name}
      </Text>
    </Stack>
  )
}

function RatingCell({ locale, record, texts }: MemberCell) {
  const filled = Math.round(record.rating)
  const rating = formatAmount(record.rating, {
    locale,
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
    style: 'decimal',
  })
  return (
    <Stack align="center" direction="row">
      <Stack
        align="center"
        aria-hidden="true"
        className="gap-0.5"
        direction="row"
        gap="0"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            className={cn(
              'size-3.5',
              star <= filled
                ? 'text-warning-foreground'
                : 'text-muted-foreground/40',
            )}
            key={star}
            weight={star <= filled ? 'fill' : 'regular'}
          />
        ))}
      </Stack>
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground="inherit"
        size="sm"
      >
        {rating}
      </Text>
      <span className="sr-only">
        {texts.rating.replace('{rating}', rating)}
      </span>
    </Stack>
  )
}

function LastSeenCell({ locale, record, texts }: MemberCell) {
  if (record.presence !== 'online')
    return (
      <Text className="tabular-nums" foreground="muted" size="sm">
        {dayText(record.lastSeen, locale)}
      </Text>
    )
  return (
    <Stack align="center" className="gap-1.5" direction="row" gap="0">
      <span
        aria-hidden="true"
        className={cn('size-2 rounded-full', presenceDots.online)}
      />
      <Text foreground="inherit" size="sm">
        {texts.presence.online}
      </Text>
    </Stack>
  )
}

function ActivityCell({ locale, record, texts }: MemberCell) {
  const percent = formatAmount(record.activity, {
    locale,
    maximumFractionDigits: 0,
    style: 'percent',
  })
  return (
    <Stack align="center" direction="row">
      <ProgressRing
        className="size-6"
        ratio={record.activity}
        strokeWidth={14}
      />
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground="inherit"
        size="sm"
      >
        {percent}
      </Text>
      <span className="sr-only">
        {texts.activity.replace('{percent}', percent)}
      </span>
    </Stack>
  )
}

function PriorityCell({ labels, record }: MemberCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.priority}
      options={memberPriorityOptions}
      value={record.priority}
      variant="plain"
    />
  )
}

function JoinedCell({ labels, locale, record }: MemberCell) {
  return (
    <DateProperty
      ariaLabel={labels.columns.joined}
      displayLabel={dayText(record.joined, locale)}
      locale={locale}
      timeZone="UTC"
      value={record.joined}
      variant="plain"
    />
  )
}

const membersParts = defineCollectionParts(membersCollection, {
  cells: {
    activity: ActivityCell,
    joined: JoinedCell,
    lastSeen: LastSeenCell,
    location: ({ record }) => (
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {record.location}
      </Text>
    ),
    member: MemberNameCell,
    priority: PriorityCell,
    rating: RatingCell,
    role: RoleCell,
    team: TeamCell,
  },
  icons: { role: IdentificationBadgeIcon, team: UsersThreeIcon },
})

type WorkloadCell = CollectionCellProps<typeof workloadCollection>

function PersonCell({ record }: WorkloadCell) {
  return (
    <Stack align="center" className="min-w-0 gap-2.5" direction="row" gap="0">
      <Avatar aria-hidden="true">
        <AvatarImage alt="" src={avatarUrl(record.name)} />
        <AvatarFallback>{getInitials(record.name)}</AvatarFallback>
      </Avatar>
      <Stack className="min-w-0" gap="0">
        <Text foreground="inherit" size="sm" truncate weight="medium">
          {record.name}
        </Text>
        {record.timeOff ? (
          <span className="truncate text-info-foreground text-xs">
            {record.timeOff}
          </span>
        ) : (
          <Text foreground="muted" size="xs" truncate>
            {record.role}
          </Text>
        )}
      </Stack>
    </Stack>
  )
}

function LoadCell({ labels, record, texts }: WorkloadCell) {
  const { capacity, over, planned } = record.thisWeek
  const hours = texts.hours
    .replace('{planned}', String(planned))
    .replace('{capacity}', String(capacity))
  const spare = (over ? texts.over : texts.room).replace(
    '{hours}',
    String(record.spare),
  )
  return (
    <Stack className="max-w-48 gap-1.5" gap="0">
      <Meter
        aria-label={labels.columns.load}
        getAriaValueText={() => `${hours}, ${spare}`}
        max={capacity}
        value={planned}
      >
        <MeterTrack>
          <MeterIndicator className={over ? 'bg-destructive' : undefined} />
        </MeterTrack>
      </Meter>
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground={over ? 'destructive' : 'muted'}
        size="xs"
        weight={over ? 'medium' : 'normal'}
      >
        {spare}
      </Text>
    </Stack>
  )
}

function WeeksCell({ record, texts }: WorkloadCell) {
  return (
    <Stack className="gap-1.5" direction="row" gap="0" render={<ul />}>
      {record.nextWeeks.map(({ capacity, label, over, planned }) => (
        <li
          className={cn(
            'grid min-w-16 rounded-md border px-2 py-1 text-xs tabular-nums',
            over
              ? 'border-destructive/32 bg-destructive/8 text-destructive-foreground'
              : 'bg-muted/40',
          )}
          key={label}
        >
          <span className="sr-only">
            {texts.week
              .replace('{week}', label)
              .replace('{planned}', String(planned))
              .replace('{capacity}', String(capacity))}
          </span>
          <span aria-hidden="true">{label}</span>
          <span aria-hidden="true" className="font-medium">
            {planned}/{capacity}
          </span>
        </li>
      ))}
    </Stack>
  )
}

const workloadParts = defineCollectionParts(workloadCollection, {
  cells: {
    load: LoadCell,
    member: PersonCell,
    unestimated: ({ record }) => (
      <span
        className={cn(
          'tabular-nums',
          record.unestimated > 0
            ? 'text-warning-foreground'
            : 'text-muted-foreground',
        )}
      >
        {record.unestimated}
      </span>
    ),
    weeks: WeeksCell,
  },
})

function useTeamRecords<D extends CollectionDefinition, TRecord extends object>(
  definition: D,
  records: readonly TRecord[],
  rules: CollectionRules<TRecord>,
) {
  const [state, setState] = useState(() => initialCollectionState(definition))
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return { setState, shown: { ...shown, state: { ...state, page } } }
}

/** The people of a team, who they are and how much work each one has. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 800 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Team',
})

/** For who manages the members of a workspace: the role, the team, the activity and when each one was last seen. */
export const Team1 = meta
  .type<{ args: CollectionProps<typeof membersCollection> }>()
  .story({
    args: {
      catalogs: memberCatalogs,
      definition: membersCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: membersParts,
      records: members,
    },
    name: 'Team1',
    render: function Render({ onStateChange, ...args }) {
      const { setState, shown } = useTeamRecords(
        membersCollection,
        args.records,
        membersRules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })

/** For who shares the work of the week: the people over their capacity first, the room of each one and the next weeks, with the work moved from the menu of the row. */
export const Team2 = meta
  .type<{ args: CollectionProps<typeof workloadCollection> }>()
  .story({
    args: {
      definition: workloadCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: workloadParts,
      records: workload,
    },
    name: 'Team2',
    render: function Render({ onStateChange, ...args }) {
      const { setState, shown } = useTeamRecords(
        workloadCollection,
        args.records,
        workloadRules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })
