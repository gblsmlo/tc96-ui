import { Button } from '@tc96/primitives/button'
import { SettingsCollapsed } from '@tc96/patterns/surfaces/settings/composition/settings-collapsed/settings-collapsed'
import { SettingsFields } from '@tc96/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsRow } from '@tc96/patterns/surfaces/settings/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/surfaces/state/composition/state-surface/state-surface'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { SettingsSwatch } from '../../shared/settings-swatch'
import { defaultSettingsCatalog1Labels } from './labels'
import { SettingsCatalog1Skeleton } from './settings-catalog-1-skeleton'
import type {
  SettingsCatalog1Action,
  SettingsCatalog1Labels,
  SettingsCatalog1Props,
  SettingsCatalog1Tag,
} from './types'

const tagsSchema = {
  defaults: {},
  fields: [{ control: 'slot', id: 'tags' }],
} as const

interface TagRowProps {
  canAddSubtag: boolean
  labels: SettingsCatalog1Labels
  onTagAction?: SettingsCatalog1Props['onTagAction']
  tag: SettingsCatalog1Tag
}

function TagActions({
  canAddSubtag,
  labels,
  onTagAction,
  tag,
}: Readonly<TagRowProps>) {
  const actions = [
    { id: 'edit', label: labels.edit },
    ...(canAddSubtag ? [{ id: 'add-subtag', label: labels.addSubtag }] : []),
    { destructive: true, id: 'delete', label: labels.delete },
  ]

  return (
    <div className="flex items-center gap-3">
      <Text
        foreground="muted"
        render={<span>{labels.usage(tag.leads, tag.tasks)}</span>}
        size="sm"
      />
      {onTagAction ? (
        <SettingsRowActions
          actions={actions}
          label={labels.actions(tag.name)}
          onAction={(action) =>
            onTagAction(tag.id, action as SettingsCatalog1Action)
          }
        />
      ) : null}
    </div>
  )
}

function TagGroup(props: Readonly<TagRowProps>) {
  const { labels, onTagAction, tag } = props

  return (
    <SettingsCollapsed
      actions={<TagActions {...props} />}
      nested
      title={
        <span className="flex items-center gap-2">
          <SettingsSwatch className={tag.colorClassName} />
          {tag.name}
        </span>
      }
    >
      {(tag.subtags ?? []).map((subtag) => (
        <SettingsRow
          endSlot={
            <TagActions
              canAddSubtag={false}
              labels={labels}
              onTagAction={onTagAction}
              tag={subtag}
            />
          }
          key={subtag.id}
          startSlot={<SettingsSwatch className={subtag.colorClassName} />}
          title={subtag.name}
        />
      ))}
    </SettingsCollapsed>
  )
}

/**
 * Tags section: tags with their lead and task counts and their subtags, each
 * with a row menu. Each tag is a `SettingsCollapsed` with its subtags inside,
 * rendered in the slot of a settings schema. Composes `SettingsSection`,
 * `SettingsFields`, `SettingsCollapsed`, `SettingsRow` and `StateSurface`. It
 * takes prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsCatalog1({
  error,
  onRetry,
  pending,
  canAddSubtag = true,
  className,
  labels: labelsProp,
  onCreate,
  onTagAction,
  tags,
}: Readonly<SettingsCatalog1Props>) {
  const labels = { ...defaultSettingsCatalog1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsCatalog1Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('mx-auto w-full max-w-2xl', className)}
      header={
        <SettingsSectionHeader
          actions={
            onCreate ? (
              <Button onClick={onCreate} size="sm">
                {labels.newTag}
              </Button>
            ) : undefined
          }
        >
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ??
        (tags.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          <SettingsFields
            schema={tagsSchema}
            slots={{
              tags: (
                <div>
                  {tags.map((tag) => (
                    <TagGroup
                      canAddSubtag={canAddSubtag}
                      key={tag.id}
                      labels={labels}
                      onTagAction={onTagAction}
                      tag={tag}
                    />
                  ))}
                </div>
              ),
            }}
            value={tagsSchema.defaults}
          />
        ))}
    </SettingsSection>
  )
}
