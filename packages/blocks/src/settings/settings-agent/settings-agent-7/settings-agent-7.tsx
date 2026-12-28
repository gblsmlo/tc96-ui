import {
  BuildingsIcon,
  GitBranchIcon,
  StorefrontIcon,
} from '@phosphor-icons/react'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsAgent7Labels } from './labels'
import { SettingsAgent7Skeleton } from './settings-agent-7-skeleton'
import type {
  SettingsAgent7Action,
  SettingsAgent7Labels,
  SettingsAgent7Props,
  SettingsAgent7Skill,
  SettingsAgent7Source,
} from './types'

const sourceIcon = {
  marketplace: StorefrontIcon,
  repository: GitBranchIcon,
  workspace: BuildingsIcon,
} as const satisfies Record<SettingsAgent7Source, unknown>

interface SkillRowProps {
  labels: SettingsAgent7Labels
  onEnabledChange?: SettingsAgent7Props['onEnabledChange']
  onSkillAction?: SettingsAgent7Props['onSkillAction']
  skill: SettingsAgent7Skill
}

function SkillRow({
  labels,
  onEnabledChange,
  onSkillAction,
  skill,
}: Readonly<SkillRowProps>) {
  const { enabled, id, name, source, sourceName, updateVersion, version } =
    skill
  const SourceIcon = sourceIcon[source]
  const details = [
    sourceName ?? labels.sources[source],
    labels.version(version),
    ...(updateVersion ? [labels.updateAvailable(updateVersion)] : []),
  ]

  return (
    <SettingsRow
      description={<span className="wrap-anywhere">{details.join(' · ')}</span>}
      leading={
        <IconFrame size="sm">
          <SourceIcon aria-hidden="true" />
        </IconFrame>
      }
      title={name}
      trailing={
        <>
          <Switch
            aria-label={name}
            checked={enabled}
            disabled={!onEnabledChange}
            onCheckedChange={(next) => onEnabledChange?.(id, next)}
          />
          {onSkillAction ? (
            <SettingsRowActions
              actions={[
                ...(updateVersion
                  ? [{ id: 'update', label: labels.update(updateVersion) }]
                  : []),
                { destructive: true, id: 'remove', label: labels.remove },
              ]}
              label={labels.actions(name)}
              onAction={(action) =>
                onSkillAction(id, action as SettingsAgent7Action)
              }
            />
          ) : null}
        </>
      }
    />
  )
}

/**
 * Skills of an agent: one row per skill with its source, version, a switch and
 * a row menu that updates or removes it. Composes `SettingsSection`,
 * `SettingsRow` and `StateSurface` with `IconFrame` and `Switch`. It takes
 * prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsAgent7({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onAdd,
  onEnabledChange,
  onSkillAction,
  skills,
}: Readonly<SettingsAgent7Props>) {
  const labels = { ...defaultSettingsAgent7Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent7Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onAdd ? (
              <Button onClick={onAdd} size="sm">
                {labels.add}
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
        (skills.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          skills.map((skill) => (
            <SkillRow
              key={skill.id}
              labels={labels}
              onEnabledChange={onEnabledChange}
              onSkillAction={onSkillAction}
              skill={skill}
            />
          ))
        ))}
    </SettingsSection>
  )
}
