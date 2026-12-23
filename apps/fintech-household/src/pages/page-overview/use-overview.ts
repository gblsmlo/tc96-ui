import { useQuery } from '@tanstack/react-query'
import { overviewQuery } from '../../api/overview.ts'
import type { Month } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'

export const useOverview = (month: Month) =>
  useQuery(overviewQuery(useWorkspace().id, month))
