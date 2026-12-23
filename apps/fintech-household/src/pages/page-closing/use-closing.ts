import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type CloseMonth,
  closeMonth,
  closingQuery,
  closingsQuery,
  reopenMonth,
} from '../../api/closing.ts'
import type { Month } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'

/** `asked` is the month of the search param; without it, the server's choice. */
export function useClosing(asked: Month | undefined) {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const list = useQuery(closingsQuery(workspaceId))
  const month = asked ?? list.data?.defaultMonth
  const detail = useQuery({
    ...closingQuery(workspaceId, month ?? ''),
    enabled: month !== undefined,
  })
  const onSuccess = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [workspaceId] }),
      queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    ])

  const close = useMutation({
    mutationFn: ({ body, month }: { body: CloseMonth; month: Month }) =>
      closeMonth(workspaceId, month, body),
    onSuccess,
  })
  const reopen = useMutation({
    mutationFn: (month: Month) => reopenMonth(workspaceId, month),
    onSuccess,
  })

  return { close, detail, list, month, reopen }
}
