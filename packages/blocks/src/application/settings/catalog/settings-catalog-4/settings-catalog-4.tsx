import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { RecordGroupRow } from '@tc96/patterns/record-group/composition/record-group-row/record-group-row'
import { SettingsCollapsed } from '@tc96/patterns/surfaces/settings/composition/settings-collapsed/settings-collapsed'
import { SettingsFields } from '@tc96/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsRow } from '@tc96/patterns/surfaces/settings/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsCatalog4Labels } from './labels'
import { SettingsCatalog4Skeleton } from './settings-catalog-4-skeleton'
import type {
  SettingsCatalog4Action,
  SettingsCatalog4Labels,
  SettingsCatalog4Phase,
  SettingsCatalog4Props,
  SettingsCatalog4Stage,
} from './types'

const phasesSchema = {
  defaults: {},
  fields: [{ control: 'slot', id: 'phases' }],
} as const

interface StageItemProps {
  first: boolean
  labels: SettingsCatalog4Labels
  last: boolean
  onStageAction?: SettingsCatalog4Props['onStageAction']
  phase: SettingsCatalog4Phase
  stage: SettingsCatalog4Stage
}

function StageItem({
  first,
  labels,
  last,
  onStageAction,
  phase,
  stage,
}: Readonly<StageItemProps>) {
  const { icon: Icon, name, tone } = stage
  const description = labels.stageDescription(
    stage.leads,
    phase.label,
    phase.closed === true,
  )
  const run = (action: SettingsCatalog4Action) =>
    onStageAction?.(stage.id, action)

  return (
    <SettingsRow
      description={description}
      endSlot={
        onStageAction ? (
          <Menu>
            <MenuTrigger
              aria-label={labels.actions(name)}
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <DotsThreeIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuItem onClick={() => run('edit')}>{labels.edit}</MenuItem>
              {stage.locked ? null : (
                <>
                  <MenuItem disabled={first} onClick={() => run('move-up')}>
                    {labels.moveUp}
                  </MenuItem>
                  <MenuItem disabled={last} onClick={() => run('move-down')}>
                    {labels.moveDown}
                  </MenuItem>
                  <MenuItem onClick={() => run('delete')} variant="destructive">
                    {labels.delete}
                  </MenuItem>
                </>
              )}
            </MenuPopup>
          </Menu>
        ) : undefined
      }
      startSlot={
        <IconFrame className={tone} shape="rounded">
          <Icon aria-hidden="true" className="size-4" />
        </IconFrame>
      }
      title={name}
    />
  )
}

interface NewStageDialogProps {
  labels: SettingsCatalog4Labels
  names: string[]
  onCreate?: SettingsCatalog4Props['onStageCreate']
  onOpenChange: (open: boolean) => void
  open: boolean
  phases: SettingsCatalog4Phase[]
}

function NewStageDialog({
  labels,
  names,
  onCreate,
  onOpenChange,
  open,
  phases,
}: Readonly<NewStageDialogProps>) {
  const defaultPhase = phases[0]?.id ?? ''
  const [name, setName] = useState('')
  const [phase, setPhase] = useState(defaultPhase)
  const trimmed = name.trim()
  const taken = names.some(
    (existing) => existing.toLowerCase() === trimmed.toLowerCase(),
  )
  const options = phases.map((item) => ({ label: item.label, value: item.id }))

  const reset = () => {
    setName('')
    setPhase(defaultPhase)
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) reset()
      }}
      onSubmit={() => {
        if (trimmed === '' || taken) return false
        onCreate?.(trimmed, phase)
        reset()
        return true
      }}
      open={open}
      size="small"
      submitDisabled={trimmed === '' || taken}
      submitLabel={labels.createStage}
      submitOnModEnter
      title={labels.dialogTitle}
      titleAncestor={labels.dialogAncestor}
    >
      <div className="grid gap-4">
        <RecordDialogHeadline
          onTitleChange={setName}
          title={name}
          titleLabel={labels.stageName}
          titlePlaceholder={labels.stageName}
        />
        <div>
          <RecordGroupRow label={labels.phase}>
            <SelectProperty
              ariaLabel={labels.phase}
              onValueChange={(value) => {
                if (value) setPhase(value)
              }}
              options={options}
              value={phase}
            />
          </RecordGroupRow>
        </div>
      </div>
    </RecordDialog>
  )
}

/**
 * Funnel stages section: stages grouped by phase, each with its icon, lead
 * count and a row menu, plus a dialog to create a stage. The phases are the
 * slot of a settings schema. Composes `SettingsSection`, `SettingsFields`,
 * `SettingsCollapsed`, `SettingsRow`, `IconFrame`, `RecordDialog` and
 * `SelectProperty`. It renders a `main` landmark. It takes prepared data, calls
 * the handlers and never fetches, filters or stores anything.
 */
export function SettingsCatalog4({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onStageAction,
  onStageCreate,
  phases,
  stages,
}: Readonly<SettingsCatalog4Props>) {
  const labels = { ...defaultSettingsCatalog4Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsCatalog4Skeleton />,
  })
  const [creating, setCreating] = useState(false)

  return (
    <main className={cn('mx-auto w-full max-w-2xl', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              onStageCreate ? (
                <Button onClick={() => setCreating(true)} size="sm">
                  {labels.newStage}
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
        {loadState ?? (
          <SettingsFields
            schema={phasesSchema}
            slots={{
              phases: (
                <div>
                  {phases.map((phase) => {
                    const group = stages.filter(
                      (stage) => stage.phase === phase.id,
                    )
                    return (
                      <SettingsCollapsed key={phase.id} title={phase.label}>
                        {group.map((stage, index) => (
                          <StageItem
                            first={index === 0}
                            key={stage.id}
                            labels={labels}
                            last={index === group.length - 1}
                            onStageAction={onStageAction}
                            phase={phase}
                            stage={stage}
                          />
                        ))}
                      </SettingsCollapsed>
                    )
                  })}
                </div>
              ),
            }}
            value={phasesSchema.defaults}
          />
        )}
      </SettingsSection>
      {onStageCreate ? (
        <NewStageDialog
          labels={labels}
          names={stages.map((stage) => stage.name)}
          onCreate={onStageCreate}
          onOpenChange={setCreating}
          open={creating}
          phases={phases}
        />
      ) : null}
    </main>
  )
}
