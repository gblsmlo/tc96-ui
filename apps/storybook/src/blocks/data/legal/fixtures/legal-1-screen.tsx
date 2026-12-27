import {
  Legal1,
  type Legal1Props,
  legalPendingChoices,
} from '@tc96/blocks/data/legal/legal-1'
import { toastManager } from '@tc96/primitives/toast'
import { type MouseEvent, useEffect, useRef } from 'react'
import { matters } from './legal.ts'

const param = 'pending'

const pendingInUrl = () => {
  const asked = new URLSearchParams(window.location.search).get(param)
  return legalPendingChoices.find((choice) => choice === asked) ?? null
}

const urlWith = (pending: string | null) => {
  const url = new URL(window.location.href)
  if (pending) url.searchParams.set(param, pending)
  else url.searchParams.delete(param)
  return url
}

const mirrorInUrl = (pending: unknown) =>
  window.history.replaceState(
    null,
    '',
    urlWith(typeof pending === 'string' ? pending : null),
  )

const openInApp = (href: string) => {
  const matter = matters.find(({ id }) => href.endsWith(`/${id}`))
  toastManager.add({
    description: 'No aplicativo, o link abre a página deste processo.',
    title: matter?.title,
    type: 'info',
  })
}

/** `Legal1` in an app that keeps the filter of the numbers in the query params: a number writes the URL, and the URL filters the list. */
export function Legal1Screen({
  onStateChange,
  state,
  ...props
}: Readonly<Legal1Props>) {
  const showPending = () => {
    if (!state) return
    const pending = pendingInUrl()
    onStateChange?.(
      {
        ...state,
        filters: pending ? { pending } : {},
        page: 1,
        savedViewId: null,
        selectedIds: [],
        view: 'all',
      },
      { filter: param, type: 'filter', value: pending },
    )
  }
  const latest = useRef(showPending)
  latest.current = showPending
  const opened = useRef(state?.filters.pending)

  useEffect(() => {
    const show = () => latest.current()
    if (pendingInUrl()) show()
    else mirrorInUrl(opened.current)
    window.addEventListener('popstate', show)
    return () => window.removeEventListener('popstate', show)
  }, [])

  const follow = (event: MouseEvent, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    if (!href.startsWith('?')) return openInApp(href)
    window.history.pushState(
      null,
      '',
      urlWith(new URLSearchParams(href).get(param)),
    )
    showPending()
  }

  return (
    <Legal1
      {...props}
      onStateChange={(next, change) => {
        mirrorInUrl(next.filters.pending)
        onStateChange?.(next, change)
      }}
      renderLink={(href) => (
        <a href={href} onClick={(event) => follow(event, href)} />
      )}
      state={state}
    />
  )
}
