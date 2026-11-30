import { useState } from 'react'
import type { LegalSavedViewRecord } from './fixtures/saved-views.ts'

export interface LegalSavedViewCallbacks {
  onSavedViewCreate?: () => void
  onSavedViewDelete?: (savedViewId: string) => void
  onSavedViewDuplicate?: (savedViewId: string) => void
  onSavedViewRename?: (savedViewId: string) => void
  onSavedViewSelect?: (savedViewId: string | null) => void
  onSavedViewUpdate?: () => void
  onSavePreference?: () => void
}

export interface LegalSavedViewProps extends LegalSavedViewCallbacks {
  savedViewId: string | null
  savedViewModified: boolean
  savedViews: LegalSavedViewRecord<unknown>[] | undefined
  savedViewsLoading?: boolean
  savedViewsPending?: boolean
}

interface LegalSavedViewsOptions<TConfig> {
  apply: (config: TConfig) => void
  config: TConfig
  reset?: () => void
}

const sameConfig = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b)

export function useLocalSavedViews<TConfig>(
  initial: readonly LegalSavedViewRecord<TConfig>[],
  { apply, config, reset }: LegalSavedViewsOptions<TConfig>,
  callbacks: LegalSavedViewCallbacks = {},
) {
  const [views, setViews] = useState<LegalSavedViewRecord<TConfig>[]>([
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

  const props: LegalSavedViewProps = {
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
    onSavePreference: () => {
      add(`Minha visão ${created + 1}`, config)
      callbacks.onSavePreference?.()
    },
    savedViewId,
    savedViewModified: Boolean(active && !sameConfig(active.config, config)),
    savedViews: views,
  }

  return { clear: () => setSavedViewId(null), props }
}
