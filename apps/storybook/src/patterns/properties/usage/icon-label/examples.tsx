import {
  CloudArrowDownIcon,
  PencilLineIcon,
  XIcon,
} from '@phosphor-icons/react'
import { IconLabelProperty } from '@tc96/ui/patterns'

export function RecordDates() {
  return (
    <dl className="grid w-72 grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 text-sm">
      <dt className="text-muted-foreground">Criado em</dt>
      <dd>
        <IconLabelProperty label="27/09/2026 às 14:05" variant="plain" />
      </dd>
      <dt className="text-muted-foreground">Atualizado em</dt>
      <dd>
        <IconLabelProperty label="03/10/2026 às 09:12" variant="plain" />
      </dd>
    </dl>
  )
}

export function RecordOrigin() {
  return (
    <div className="flex flex-wrap gap-2">
      <IconLabelProperty
        ariaLabel="Origem"
        icon={PencilLineIcon}
        label="Manual"
      />
      <IconLabelProperty
        ariaLabel="Origem"
        icon={CloudArrowDownIcon}
        label="Importado do CRM"
      />
    </div>
  )
}

export function CategoryDirection() {
  return (
    <div className="flex flex-wrap gap-2">
      <IconLabelProperty
        label="Receita"
        leading={
          <span aria-hidden="true" className="size-2 rounded-full bg-success" />
        }
      />
      <IconLabelProperty
        label="Despesa"
        leading={
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-destructive"
          />
        }
      />
    </div>
  )
}

export function RemovableFilter() {
  return (
    <IconLabelProperty
      ariaLabel="Filtro"
      label="Responsável: Ana Souza"
      trailing={
        <button
          aria-label="Remover filtro Responsável: Ana Souza"
          className="flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          type="button"
        >
          <XIcon aria-hidden="true" className="size-3" />
        </button>
      }
      trailingVisibility="hover"
    />
  )
}
