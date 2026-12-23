import { useQuery } from '@tanstack/react-query'
import { statementQuery } from '../../api/accounts.ts'
import { HttpError } from '../../api/http.ts'
import type { Month } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useStatement(accountId: string, month: Month) {
  const query = useQuery(statementQuery(useWorkspace().id, accountId, month))

  return {
    notFound: query.error instanceof HttpError && query.error.status === 404,
    query,
  }
}
