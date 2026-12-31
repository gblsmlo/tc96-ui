import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { StarIcon, UserIcon, UsersThreeIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { FlagProperty } from '@tc96/patterns/properties/display/flag/flag-property'
import { SettingsCollapsed } from '@tc96/patterns/setting-surface/composition/settings-collapsed/settings-collapsed'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import {
  clampMonthStartDay,
  monthStartDays,
} from '../../shared/month-start-day'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { SettingsSelect } from '../../shared/settings-select'
import { defaultSettingsWorkspace3Labels } from './labels'
import { SettingsWorkspace3Skeleton } from './settings-workspace-3-skeleton'
import type {
  SettingsWorkspace3Action,
  SettingsWorkspace3Labels,
  SettingsWorkspace3OrganizationKind,
  SettingsWorkspace3Props,
  SettingsWorkspace3Workspace,
} from './types'

const organizationIcons = {
  family: UsersThreeIcon,
  solo: UserIcon,
} satisfies Record<SettingsWorkspace3OrganizationKind, typeof UserIcon>

interface WorkspaceGroupProps {
  isDefault: boolean
  labels: SettingsWorkspace3Labels
  locale: string
  onMonthStartDayChange?: SettingsWorkspace3Props['onMonthStartDayChange']
  onWorkspaceAction?: SettingsWorkspace3Props['onWorkspaceAction']
  workspace: SettingsWorkspace3Workspace
}

function WorkspaceGroup({
  isDefault,
  labels,
  locale,
  onMonthStartDayChange,
  onWorkspaceAction,
  workspace,
}: Readonly<WorkspaceGroupProps>) {
  const home = workspace.kind === 'home'
  const day = clampMonthStartDay(workspace.monthStartDay)
  const actions = [
    { id: 'rename', label: labels.rename },
    ...(isDefault
      ? []
      : [
          { id: 'make-default', label: labels.makeDefault },
          ...(home
            ? []
            : [{ destructive: true, id: 'archive', label: labels.archive }]),
        ]),
  ]

  return (
    <SettingsCollapsed
      actions={
        isDefault || onWorkspaceAction ? (
          <>
            <FlagProperty
              active={isDefault}
              activeIcon={StarIcon}
              label={labels.default}
            />
            {onWorkspaceAction ? (
              <SettingsRowActions
                actions={actions}
                label={labels.actions(workspace.name)}
                onAction={(action) =>
                  onWorkspaceAction(
                    workspace.id,
                    action as SettingsWorkspace3Action,
                  )
                }
              />
            ) : null}
          </>
        ) : undefined
      }
      nested
      title={workspace.name}
    >
      <SettingsRow
        description={
          home
            ? new Intl.ListFormat(locale, {
                style: 'long',
                type: 'conjunction',
              }).format((workspace.members ?? []).map(({ name }) => name))
            : labels.privateMembers
        }
        trailing={
          home && onWorkspaceAction ? (
            <Button
              aria-label={labels.changeMembersOf(workspace.name)}
              onClick={() => onWorkspaceAction(workspace.id, 'members')}
              size="sm"
              variant="outline"
            >
              {labels.changeMembers}
            </Button>
          ) : undefined
        }
        title={labels.members}
      />
      <SettingsRow
        trailing={
          onMonthStartDayChange ? (
            <SettingsSelect
              ariaLabel={labels.monthStartDayOf(workspace.name)}
              items={monthStartDays.map((value) => ({
                label: labels.monthStartDayOption(value),
                value: String(value),
              }))}
              onValueChange={(next) =>
                onMonthStartDayChange(workspace.id, Number(next))
              }
              value={String(day)}
            />
          ) : (
            <Text
              foreground="muted"
              render={<span>{labels.monthStartDayOption(day)}</span>}
              size="sm"
            />
          )
        }
        title={labels.monthStartDay}
      />
      {home ? (
        <SettingsRow
          description={
            workspace.splitRule
              ? labels.splitRule(workspace.splitRule)
              : labels.splitNotSet
          }
          trailing={
            onWorkspaceAction ? (
              <Button
                onClick={() => onWorkspaceAction(workspace.id, 'agreement')}
                size="sm"
                variant="outline"
              >
                {labels.agreement}
              </Button>
            ) : undefined
          }
          title={labels.split}
        />
      ) : null}
    </SettingsCollapsed>
  )
}

/**
 * Workspaces of a finance organization: the organization and its kind, the
 * home a family shares and the private workspaces of the person who looks at
 * the screen, each with who takes part, the day its month starts and, for the
 * home, how it splits its expenses. Composes `SettingsSection`,
 * `SettingsCollapsed`, `SettingsRow` and `FlagProperty`. It takes prepared
 * data, calls the handlers and never fetches, filters or stores anything: the
 * split is only asked for, through `onWorkspaceAction` with `agreement`.
 */
export function SettingsWorkspace3({
  error,
  onRetry,
  pending,
  className,
  defaultWorkspaceId,
  labels: labelsProp,
  locale: localeProp,
  onBecomeFamily,
  onCreate,
  onMonthStartDayChange,
  onWorkspaceAction,
  organization,
  workspaces,
}: Readonly<SettingsWorkspace3Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsWorkspace3Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsWorkspace3Skeleton />,
  })
  const OrganizationIcon = organizationIcons[organization.kind]
  const homes = workspaces.filter(({ kind }) => kind === 'home')
  const privates = workspaces.filter(({ kind }) => kind === 'private')
  const groups = (list: SettingsWorkspace3Workspace[]) => (
    <div>
      {list.map((workspace) => (
        <WorkspaceGroup
          isDefault={workspace.id === defaultWorkspaceId}
          key={workspace.id}
          labels={labels}
          locale={locale}
          onMonthStartDayChange={onMonthStartDayChange}
          onWorkspaceAction={onWorkspaceAction}
          workspace={workspace}
        />
      ))}
    </div>
  )

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {labels.organizationTitle}
            </SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <SettingsRow
            description={labels.organizationDescription(organization.kind)}
            trailing={
              <div className="flex items-center gap-3">
                <Badge variant="outline">
                  {labels.organizationKind(organization.kind)}
                </Badge>
                {organization.kind === 'solo' && onBecomeFamily ? (
                  <Button onClick={onBecomeFamily} size="sm" variant="outline">
                    {labels.becomeFamily}
                  </Button>
                ) : null}
              </div>
            }
            leading={
              <IconFrame shape="rounded">
                <OrganizationIcon aria-hidden="true" className="size-4" />
              </IconFrame>
            }
            title={organization.name}
          />
        )}
      </SettingsSection>
      {!loadState && homes.length > 0 ? (
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>{labels.homeTitle}</SettingsSectionTitle>
              <SettingsSectionDescription>
                {labels.homeDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          {groups(homes)}
        </SettingsSection>
      ) : null}
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={
                onCreate ? (
                  <Button onClick={onCreate} size="sm">
                    {labels.newWorkspace}
                  </Button>
                ) : undefined
              }
            >
              <SettingsSectionTitle>{labels.privateTitle}</SettingsSectionTitle>
              <SettingsSectionDescription>
                {labels.privateDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          {privates.length === 0 ? (
            <StateSurface
              description={labels.emptyDescription}
              kind="empty"
              title={labels.emptyTitle}
            />
          ) : (
            groups(privates)
          )}
        </SettingsSection>
      )}
    </div>
  )
}
