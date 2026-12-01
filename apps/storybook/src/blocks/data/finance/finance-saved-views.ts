import { useState } from 'react'
import type { FinanceSavedViewRecord } from './fixtures/saved-views.ts'

export interface FinanceSavedViewCallbacks {
  onSavedViewCreate?: () => void
  onSavedViewDelete?: (savedViewId: string) => void
  onSavedViewDuplicate?: (savedViewId: string) => void
  onSavedViewRename?: (savedViewId: string) => void
  onSavedViewSelect?: (savedViewId: string | null) => void
  onSavedViewUpdate?: () => void
}

export interface FinanceSavedViewProps extends FinanceSavedViewCallbacks {
  savedViewId: string | null
  savedViewModified: boolean
  savedViews: FinanceSavedViewRecord<unknown>[] | undefined
}

interface FinanceSavedViewsOptions<TConfig> {
  apply: (config: TConfig) => void
  config: TConfig
  reset?: () => void
}

const sameConfig = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b)

export function useLocalSavedViews<TConfig>(
  initial: readonly FinanceSavedViewRecord<TConfig>[],
  { apply, config, reset }: FinanceSavedViewsOptions<TConfig>,
  callbacks: FinanceSavedViewCallbacks = {},
) {
  const [views, setViews] = useState<FinanceSavedViewRecord<TConfig>[]>([
    ...initial,
  ])
  const [savedViewId, setSavedViewId] = useState<string | null>(null)
  const [created, setCreated] = useState(0)
  const active = views.find((view) => view.id === savedViewId)

  const add = (label: string, viewConfig: TConfig) => {
    const id = `local-view-${created + 1}`
    setCreated(created + 1)
    setViews((current) => [...current, { config: viewConfig, id, label }])
    setSavedViewId(id)
  }

  const props: FinanceSavedViewProps = {
    onSavedViewCreate: () => {
      add(`Minha visão ${created + 1}`, config)
      callbacks.onSavedViewCreate?.()
    },
    onSavedViewDelete: (id) => {
      setViews((current) => current.filter((view) => view.id !== id))
      if (id === savedViewId) setSavedViewId(null)
      callbacks.onSavedViewDelete?.(id)
    },
    onSavedViewDuplicate: (id) => {
      const view = views.find((item) => item.id === id)
      if (view) add(`${view.label} (cópia)`, view.config)
      callbacks.onSavedViewDuplicate?.(id)
    },
    onSavedViewRename: (id) => callbacks.onSavedViewRename?.(id),
    onSavedViewSelect: (id) => {
      const view = views.find((item) => item.id === id)
      setSavedViewId(view ? view.id : null)
      if (view) apply(view.config)
      else reset?.()
      callbacks.onSavedViewSelect?.(id)
    },
    onSavedViewUpdate: () => {
      setViews((current) =>
        current.map((view) =>
          view.id === savedViewId ? { ...view, config } : view,
        ),
      )
      callbacks.onSavedViewUpdate?.()
    },
    savedViewId,
    savedViewModified: Boolean(active && !sameConfig(active.config, config)),
    savedViews: views,
  }

  return { clear: () => setSavedViewId(null), props }
}
