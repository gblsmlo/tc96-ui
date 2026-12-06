import { GridFourIcon } from '@phosphor-icons/react'

export interface SavedView {
  count?: number
  id: string
  label: string
}

export const savedViews: SavedView[] = [
  {
    count: 12,
    id: 'recent',
    label: 'Pessoas contatadas recentemente',
  },
  {
    count: 248,
    id: 'all',
    label: 'Todas as pessoas',
  },
  {
    count: 0,
    id: 'overdue',
    label: 'Aguardando retorno',
  },
]

export const ViewIcon = () => (
  <span className="inline-flex size-4 items-center justify-center rounded-sm bg-primary text-primary-foreground">
    <GridFourIcon aria-hidden="true" className="size-3" />
  </span>
)
