'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import {
  type CollectionSlotProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar-button'
import {
  LegalClientsCell,
  LegalKanbanCard,
  LegalNumberCell,
  LegalOwnerCell,
  LegalStageField,
  LegalTagsCell,
  LegalTextField,
  LegalTitleCell,
  LegalToneTextField,
} from '../shared/legal-cells'
import {
  legalMatterKinds,
  legalMatterTakesPhase,
} from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal1Definition } from './legal-1-definition'

const cells = {
  title: LegalTitleCell,
  kind: ({ record, texts }) => (
    <LegalTextField value={texts.kinds[record.kind]} />
  ),
  number: LegalNumberCell,
  phase: ({ labels, options, record, report }) => (
    <LegalStageField
      label={labels.columns.phase}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'phaseId', id: record.id, type: 'edit', value })
      }
      options={options.phases.filter((phase) =>
        legalMatterTakesPhase(record, phase),
      )}
      value={record.phaseId}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  deadline: ({ record }) => <LegalToneTextField value={record.nextDeadline} />,
  area: ({ record, texts }) => (
    <LegalTextField value={record.area ? texts.areas[record.area] : null} />
  ),
  court: ({ record }) => <LegalTextField value={record.court} />,
  instance: ({ record }) => <LegalTextField value={record.instance} />,
  pole: ({ labels, record }) => (
    <LegalTextField
      value={record.pole ? labels.options.pole[record.pole] : null}
    />
  ),
  tags: LegalTagsCell,
} satisfies LegalCellsOf<typeof legal1Definition>

function CreateMenu({
  pending,
  report,
  state,
  texts,
}: CollectionSlotProps<typeof legal1Definition, LegalPartsOptions>) {
  const { view } = state
  if (view === 'lawsuit' || view === 'matter')
    return (
      <DataCollectionToolbarButton
        disabled={pending}
        onClick={() => report({ option: view, type: 'create' })}
        variant="default"
      >
        {texts.createKinds[view]}
      </DataCollectionToolbarButton>
    )
  return (
    <Menu>
      <MenuTrigger
        aria-label={texts.createName}
        disabled={pending}
        render={
          <ToolbarButton
            disabled={pending}
            render={<Button disabled={pending} type="button" />}
          />
        }
      >
        {texts.createMenu}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {legalMatterKinds.map((kind) => (
          <MenuItem
            key={kind}
            onClick={() => report({ option: kind, type: 'create' })}
          >
            <span className="grid gap-0.5">
              <span>{texts.kinds[kind]}</span>
              <span className="text-muted-foreground text-xs">
                {texts.kindHints[kind]}
              </span>
            </span>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

export const legal1Parts = defineCollectionParts<
  typeof legal1Definition,
  LegalPartsOptions
>(legal1Definition, {
  cells,
  icons: legalIcons,
  options: legalDefaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={cells}
        groupColumns={{ ...legalStageColumns('phase'), kind: 'kind' }}
      />
    ),
  },
  slots: { toolbarEnd: CreateMenu },
})
