import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  Legal1,
  type Legal1Client,
  type Legal1Contract,
  type Legal1Deadline,
  type Legal1Fee,
  type Legal1GroupBy,
  type Legal1Matter,
  type Legal1MatterColumnId,
  type Legal1MatterView,
  type Legal1Mode,
  type Legal1Preference,
  type Legal1Publication,
  legal1DefaultVisibleColumns,
} from '@tc96/ui/blocks/data/legal/legal-1'
import { useState } from 'react'
import { fetchJson } from '../../../mocks/api.ts'
import {
  type Legal1Page,
  legal1Handlers,
  legal1Path,
} from '../../../mocks/legal-1.ts'
import {
  clients,
  type Legal1MatterSavedViewConfig,
  owners,
  pageSize,
  phases,
  tags,
} from './fixtures/legal-1.ts'
import { useSavedViewsQuery } from './legal-saved-views.ts'

interface MattersPageProps {
  onBulkArchive?: (recordIds: string[]) => void
  onSavePreference?: (preference: Legal1Preference) => void
}

const MattersPage = ({
  onBulkArchive,
  onSavePreference,
}: Readonly<MattersPageProps>) => {
  const queryClient = useQueryClient()
  const [mode, setMode] = useState<Legal1Mode>('table')
  const [view, setView] = useState<Legal1MatterView>('all')
  const [groupBy, setGroupBy] = useState<Legal1GroupBy | null>(null)
  const [visibleColumns, setVisibleColumns] = useState<
    readonly Legal1MatterColumnId[]
  >(legal1DefaultVisibleColumns.matters)
  const [ownerFilter, setOwnerFilter] = useState<string | null>(null)
  const [stageFilter, setStageFilter] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const views = useSavedViewsQuery<Legal1MatterSavedViewConfig>(
    'legal-1-matters',
    {
      apply: (config) => {
        setView(config.view)
        setOwnerFilter(config.ownerFilter)
        setStageFilter(config.stageFilter)
        setPage(1)
      },
      config: { ownerFilter, stageFilter, view },
    },
  )

  const params = new URLSearchParams({
    limit: String(pageSize),
    page: String(page),
    view,
  })
  if (ownerFilter) params.set('ownerId', ownerFilter)
  for (const stageId of stageFilter) params.append('stageId', stageId)
  const queryKey = ['data', 'legal', 'legal-1', 'matters', params.toString()]

  const { data, isError, isPending, refetch } = useQuery({
    placeholderData: keepPreviousData,
    queryFn: () =>
      fetchJson<Legal1Page<Legal1Matter>>(
        `${legal1Path('matters')}?${params.toString()}`,
      ),
    queryKey,
  })
  const update = (ids: readonly string[], change: Partial<Legal1Matter>) =>
    queryClient.setQueryData<Legal1Page<Legal1Matter>>(queryKey, (current) =>
      current
        ? {
            ...current,
            items: current.items.map((item) =>
              ids.includes(item.id) ? { ...item, ...change } : item,
            ),
          }
        : current,
    )
  const firstPage = () => setPage(1)

  return (
    <Legal1
      {...views.props}
      clients={clients}
      context="matters"
      counts={data?.counts}
      error={isError}
      filtered={Boolean(ownerFilter || stageFilter.length)}
      groupBy={groupBy}
      mode={mode}
      onBulkArchive={(ids) => {
        onBulkArchive?.(ids)
        update(ids, { archived: true })
      }}
      onBulkOwnerChange={(ids, ownerId) => update(ids, { ownerId })}
      onBulkStageChange={(ids, phaseId) => update(ids, { phaseId })}
      onGroupByChange={setGroupBy}
      onModeChange={setMode}
      onOwnerChange={(id, ownerId) => update([id], { ownerId })}
      onOwnerFilterChange={(next) => {
        setOwnerFilter(next)
        firstPage()
      }}
      onPageChange={setPage}
      onRetry={() => refetch()}
      onSavePreference={onSavePreference}
      onSelectedIdsChange={setSelectedIds}
      onStageChange={(id, phaseId) => update([id], { phaseId })}
      onStageFilterChange={(next) => {
        setStageFilter(next)
        firstPage()
      }}
      onTagsChange={(id, tagIds) => update([id], { tagIds })}
      onBulkUnarchive={(ids) => update(ids, { archived: false })}
      onViewChange={(next) => {
        setView(next)
        firstPage()
        views.clear()
      }}
      onVisibleColumnsChange={setVisibleColumns}
      ownerFilter={ownerFilter}
      owners={owners}
      page={page}
      pageCount={Math.max(1, Math.ceil((data?.total ?? 0) / pageSize))}
      pageSize={pageSize}
      pending={isPending}
      phases={phases}
      records={data?.items ?? []}
      selectedIds={selectedIds}
      stageFilter={stageFilter}
      tags={tags}
      total={data?.total}
      view={view}
      visibleColumns={visibleColumns}
    />
  )
}

function useContextPage<TRecord>(
  context: 'clients' | 'contracts' | 'deadlines' | 'fees' | 'publications',
) {
  const [mode, setMode] = useState<Legal1Mode>('table')
  const { data, isError, isPending, refetch } = useQuery({
    queryFn: () => fetchJson<Legal1Page<TRecord>>(legal1Path(context)),
    queryKey: ['data', 'legal', 'legal-1', context],
  })
  return {
    error: isError,
    mode,
    onModeChange: setMode,
    onRetry: () => refetch(),
    owners,
    pending: isPending,
    records: data?.items ?? [],
    total: data?.total,
  }
}

const DeadlinesPage = () => (
  <Legal1
    {...useContextPage<Legal1Deadline>('deadlines')}
    clients={clients}
    context="deadlines"
  />
)

const PublicationsPage = () => (
  <Legal1
    {...useContextPage<Legal1Publication>('publications')}
    context="publications"
  />
)

const ContractsPage = () => (
  <Legal1
    {...useContextPage<Legal1Contract>('contracts')}
    clients={clients}
    context="contracts"
  />
)

const FeesPage = () => (
  <Legal1 {...useContextPage<Legal1Fee>('fees')} context="fees" />
)

const ClientsPage = () => (
  <Legal1 {...useContextPage<Legal1Client>('clients')} context="clients" />
)

const meta = {
  component: MattersPage,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  tags: ['!autodocs', 'msw'],
  title: 'Blocks/Data/Legal/Usages',
} satisfies Meta<typeof MattersPage>

export default meta

type Story = StoryObj<typeof meta>

const loaded = (context: Parameters<typeof legal1Handlers.loaded>[0]) =>
  (({ msw }) => {
    msw.use(legal1Handlers.loaded(context), ...legal1Handlers.savedViews())
  }) satisfies Story['beforeEach']

export const Matters: Story = { beforeEach: loaded('matters') }

export const Deadlines: Story = {
  beforeEach: loaded('deadlines'),
  render: () => <DeadlinesPage />,
}

export const Publications: Story = {
  beforeEach: loaded('publications'),
  render: () => <PublicationsPage />,
}

export const Contracts: Story = {
  beforeEach: loaded('contracts'),
  render: () => <ContractsPage />,
}

export const Fees: Story = {
  beforeEach: loaded('fees'),
  render: () => <FeesPage />,
}

export const Clients: Story = {
  beforeEach: loaded('clients'),
  render: () => <ClientsPage />,
}
