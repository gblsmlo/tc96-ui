import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  type ActivityCommand,
  type ActivityIntent,
  applyIntent,
  type RecordActivityState,
  recordActivityPath,
} from './activity-api.ts'

const request = async (input: string, init?: RequestInit) => {
  const response = await fetch(input, init)
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return (await response.json()) as RecordActivityState
}

export interface RecordActivityOptions {
  /** Makes every write fail, to see the screen go back. */
  readonly failWrites?: boolean
  readonly record: string
}

/** The activity of a record: what the server confirmed plus the writes on their way. A write that fails leaves the list on its own. */
export function useRecordActivity({
  failWrites = false,
  record,
}: RecordActivityOptions) {
  const path = recordActivityPath(record)
  const client = useQueryClient()
  const { data, isError, refetch } = useQuery({
    queryFn: () => request(path),
    queryKey: [path],
    refetchOnWindowFocus: false,
  })
  const { mutateAsync } = useMutation({
    mutationFn: (intent: ActivityIntent) =>
      request(failWrites ? `${path}?fail=1` : path, {
        body: JSON.stringify({
          ...intent,
          expectedVersion: client.getQueryData<RecordActivityState>([path])
            ?.version,
        }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      }),
    mutationKey: [path],
    onError: () => client.invalidateQueries({ queryKey: [path] }),
    onSuccess: (confirmed) => client.setQueryData([path], confirmed),
    scope: { id: path },
  })
  const pending = useMutationState({
    filters: { mutationKey: [path], status: 'pending' },
    select: ({ state }) => state.variables as ActivityIntent,
  })

  /** Whether the server took the command. */
  const send = async (command: ActivityCommand) => {
    try {
      await mutateAsync({ command, key: crypto.randomUUID() })
      return true
    } catch {
      return false
    }
  }

  return {
    activity: data && pending.reduce(applyIntent, data),
    isError,
    pendingIds: new Set(pending.map(({ key }) => key)),
    refetch,
    send,
  }
}

export type RecordActivity = ReturnType<typeof useRecordActivity>

export interface ReadyActivity extends Pick<
  RecordActivity,
  'pendingIds' | 'send'
> {
  readonly activity: RecordActivityState
}
