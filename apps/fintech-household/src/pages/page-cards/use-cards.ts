import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type CardDetails,
  cardsQuery,
  createCard,
  updateCard,
} from '../../api/cards.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useCards() {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const query = useQuery(cardsQuery(workspaceId))
  const onSuccess = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [workspaceId] }),
      queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    ])

  const create = useMutation({
    mutationFn: (details: CardDetails) => createCard(workspaceId, details),
    onSuccess,
  })
  const edit = useMutation({
    mutationFn: ({ details, id }: { details: CardDetails; id: string }) =>
      updateCard(workspaceId, id, details),
    onSuccess,
  })
  const archive = useMutation({
    mutationFn: (id: string) => updateCard(workspaceId, id, { archived: true }),
    onSuccess,
  })

  return {
    archive,
    create: create.mutateAsync,
    edit: edit.mutateAsync,
    query,
  }
}
