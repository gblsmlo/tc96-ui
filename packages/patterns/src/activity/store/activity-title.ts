'use client'

import { createContext } from 'react'

export interface ActivityTitleStore {
  id: string
  setMounted: (mounted: boolean) => void
}

export const ActivityTitleContext = createContext<
  ActivityTitleStore | undefined
>(undefined)

export const ActivityDayLabelContext = createContext(false)
