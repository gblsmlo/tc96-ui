'use client'

import { ImageIcon, PlusIcon } from '@phosphor-icons/react'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupItem } from '@tc96/patterns/record-group/composition/record-group-item/record-group-item'
import { RecordGroupSubgroup } from '@tc96/patterns/record-group/composition/record-group-subgroup/record-group-subgroup'
import type {
  RecordGroupListItem,
  RecordGroupViewProps,
} from '@tc96/patterns/record-group/core'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Text } from '@tc96/primitives/text'
import type { RecordSingleCampaigns1Schemas } from './schema-ui'
import type { RecordSingleCampaigns1AdSet } from './types'

type AdsGroup = RecordGroupViewProps<
  RecordSingleCampaigns1Schemas['groups']['ads']
>

interface CampaignAdSetsProps extends Pick<
  AdsGroup,
  'loading' | 'onAdd' | 'onItemOpen' | 'renderLink' | 'schema' | 'variant'
> {
  adSets: readonly RecordSingleCampaigns1AdSet[]
  emptyAdSet: string
  value?: readonly RecordGroupListItem[]
}

function RowMeta({
  badge,
  text,
}: Readonly<Pick<RecordGroupListItem, 'badge' | 'text'>>) {
  return (
    <>
      {text ? <span className="truncate">{text}</span> : null}
      {badge ? (
        <StatusBadge status={badge.status}>{badge.label}</StatusBadge>
      ) : null}
    </>
  )
}

function Ad({
  ad,
  onItemOpen,
  renderLink,
}: Readonly<
  { ad: RecordGroupListItem } & Pick<AdsGroup, 'onItemOpen' | 'renderLink'>
>) {
  const { badge, href, id, text, title } = ad
  return (
    <RecordGroupItem
      href={href}
      leading={<ImageIcon aria-hidden="true" />}
      meta={
        badge || text ? (
          <span className="flex min-w-0 items-center justify-end gap-2">
            <RowMeta badge={badge} text={text} />
          </span>
        ) : undefined
      }
      onClick={
        onItemOpen && href === undefined ? () => onItemOpen(id) : undefined
      }
      render={href === undefined ? undefined : renderLink?.(href)}
      title={title}
    />
  )
}

/** The ad sets of a campaign, each closing over its ads. */
export function CampaignAdSets({
  adSets,
  emptyAdSet,
  loading = false,
  onAdd,
  onItemOpen,
  renderLink,
  schema,
  value = [],
  variant,
}: Readonly<CampaignAdSetsProps>) {
  return (
    <RecordGroup
      actions={
        onAdd ? (
          <RecordGroupActionMenu
            icon={PlusIcon}
            items={schema.add.items}
            label={schema.labels.add}
            onSelect={onAdd}
          />
        ) : undefined
      }
      count={adSets.length}
      empty={!loading && adSets.length === 0}
      emptyLabel={schema.labels.empty}
      loading={loading}
      loadingLabel={schema.labels.loading}
      title={schema.title}
      variant={variant}
    >
      {adSets.map(({ badge, id, name, text }) => {
        const ads = value.filter(({ section }) => section === id)
        return (
          <RecordGroupSubgroup
            count={ads.length}
            defaultOpen
            key={id}
            meta={
              badge || text ? <RowMeta badge={badge} text={text} /> : undefined
            }
            title={name}
          >
            {ads.length > 0 ? (
              ads.map((ad) => (
                <Ad
                  ad={ad}
                  key={ad.id}
                  onItemOpen={onItemOpen}
                  renderLink={renderLink}
                />
              ))
            ) : (
              <Text foreground="muted" render={<p />} size="sm">
                {emptyAdSet}
              </Text>
            )}
          </RecordGroupSubgroup>
        )
      })}
    </RecordGroup>
  )
}
