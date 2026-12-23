import {
  type QueryClient,
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query'
import { redirect, useNavigate } from '@tanstack/react-router'
import { HttpError } from '../api/http.ts'
import { changeWorkspace, sessionQuery, signOut } from '../api/session.ts'
import { canManage, canWrite } from '../domain/access.ts'
import {
  financialMonth,
  financialMonthOf,
  startDayOf,
} from '../domain/months.ts'
import type {
  FinancialMonth,
  Month,
  Session,
  Workspace,
} from '../domain/types.ts'

/** The guard of the app: no session leads to the login, no organization to the welcome. */
export async function requireSession(queryClient: QueryClient, href: string) {
  try {
    await queryClient.ensureQueryData(sessionQuery)
  } catch (error) {
    if (error instanceof HttpError && error.status === 401)
      throw redirect({ search: { redirect: href }, to: '/login' })
    if (error instanceof HttpError && error.status === 403)
      throw redirect({ to: '/welcome' })
    throw error
  }
}

/** The session, for what renders inside the app shell: the guard has loaded it. */
export const useSession = (): Session => useSuspenseQuery(sessionQuery).data

export function useWorkspace(): Workspace {
  const { workspaceId, workspaces } = useSession()
  const workspace = workspaces.find(({ id }) => id === workspaceId)
  if (!workspace) throw new Error(`The session has no workspace ${workspaceId}`)
  return workspace
}

/** False for a viewer, who sees no write button. */
export const useCanWrite = (): boolean => canWrite(useSession().role)

/** True for the owner of the organization. */
export const useCanManage = (): boolean => canManage(useSession().role)

/** The month of the search param, or the current one, in the current workspace. */
export function useFinancialMonth(month?: Month): FinancialMonth {
  const { person, today } = useSession()
  const startDay = startDayOf(useWorkspace(), person)
  return month
    ? financialMonth(month, startDay)
    : financialMonthOf(today, startDay)
}

export function useChangeWorkspace() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: changeWorkspace,
    onSuccess: (session) => {
      queryClient.setQueryData(sessionQuery.queryKey, session)
    },
  })
}

export function useSignOut() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: signOut,
    // The pages of the shell read the session, so they leave before it is dropped.
    onSuccess: async () => {
      await navigate({ to: '/login' })
      queryClient.clear()
    },
  })
}
