import {
  ArrowsDownUpIcon,
  GridFourIcon,
  RadioButtonIcon,
  SignpostIcon,
} from '@phosphor-icons/react'
import {
  CollectionSearchField,
  CollectionToolbar,
  FilterCheckboxSubmenu,
  type FilterCheckboxSubmenuProps,
  FilterRadioSubmenu,
  SortRadioSubmenu,
  ViewSettings,
  type ViewSettingsMode,
  ViewSettingsSection,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import {
  collectionFilterSubmenuPtBr,
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../../vocabulary/pt-br/patterns/collection.ts'

export function ExternalSearchValue() {
  const [value, setValue] = useState('ana')

  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => setValue('bruno')}>
        Voltar para a busca salva
      </Button>
      <CollectionToolbar
        {...collectionToolbarPtBr}
        left={
          <CollectionSearchField
            {...collectionSearchFieldPtBr}
            label="Buscar contatos"
            onCommit={setValue}
            value={value}
          />
        }
      />
    </div>
  )
}

const filterOptions = [
  ['person', 'Pessoa'],
  ['organization', 'Organização'],
] as const

export function FilterSubmenu({
  loading,
  onValueChange,
  value,
}: Readonly<{
  loading?: boolean
  onValueChange: (value: string) => void
  value?: string
}>) {
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
          <ViewSettingsSection label="Filtrado por">
            <FilterRadioSubmenu
              icon={RadioButtonIcon}
              clearLabel={collectionFilterSubmenuPtBr.clearLabel}
              label="Tipo"
              loading={loading}
              onValueChange={onValueChange}
              options={filterOptions}
              value={value}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const phaseOptions: FilterCheckboxSubmenuProps['options'] = [
  ['triage', 'Triagem'],
  {
    label: 'Conhecimento',
    options: [
      ['petition', 'Petição inicial'],
      ['hearing', 'Audiência'],
    ],
  },
  { label: 'Recursal', options: [['appeal', 'Apelação']] },
]

export function PhaseFilterSubmenu({
  clearLabel,
  defaultValue = [],
  loading,
  onValueChange,
}: Readonly<{
  clearLabel?: string
  defaultValue?: readonly string[]
  loading?: boolean
  onValueChange: (value: string[]) => void
}>) {
  const [value, setValue] = useState(defaultValue)
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
          <ViewSettingsSection label="Filtrado por">
            <FilterCheckboxSubmenu
              clearLabel={clearLabel}
              icon={SignpostIcon}
              label="Fase"
              loading={loading}
              onValueChange={(next) => {
                onValueChange(next)
                setValue(next)
              }}
              options={phaseOptions}
              value={value}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const sortOptions = [
  ['fatal', 'Data fatal'],
  ['internal', 'Data interna'],
] as const

type DeadlineSort = (typeof sortOptions)[number][0]

export function DeadlineSortSubmenu({
  onValueChange,
}: Readonly<{ onValueChange: (value: string) => void }>) {
  const [sort, setSort] = useState<DeadlineSort>('fatal')
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr}>
          <ViewSettingsSection label="Ordenar">
            <SortRadioSubmenu
              icon={ArrowsDownUpIcon}
              label="Ordenação"
              onValueChange={(next) => {
                onValueChange(next)
                setSort(next)
              }}
              options={sortOptions}
              value={sort}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

export const modesOf = (count: number): ViewSettingsMode[] =>
  Array.from({ length: count }, (_, index) => ({
    icon: GridFourIcon,
    label: `Modo ${index + 1}`,
    value: `mode-${index + 1}`,
  }))
