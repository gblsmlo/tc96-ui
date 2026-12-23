import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cardQuery, type InvoicePayment, payInvoice } from '../../api/cards.ts'
import { HttpError } from '../../api/http.ts'
import type { Month } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useCard(cardId: string) {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const query = useQuery(cardQuery(workspaceId, cardId))

  const pay = useMutation({
    mutationFn: ({ month, ...payment }: InvoicePayment & { month: Month }) =>
      payInvoice(workspaceId, cardId, month, payment),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: [workspaceId] }),
        queryClient.invalidateQueries({ queryKey: ['notifications'] }),
      ]),
  })

  return {
    notFound: query.error instanceof HttpError && query.error.status === 404,
    pay: pay.mutateAsync,
    query,
  }
}
