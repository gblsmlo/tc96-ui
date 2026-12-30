import type {
  ShellBreadcrumbItem,
  ShellNavGroup,
  ShellNavItem,
  ShellNavSubItem,
} from '../core'

export interface ShellLocationInput {
  /** The navigation of the sidebar, without `active`. */
  groups: ShellNavGroup[]
  /** Name of a page under a navigation item, such as a record: it ends the trail and the item before it becomes a link. */
  page?: string
  /** The path of the address, as the router gives it. */
  pathname: string
  /** The first step of the trail, such as the settings level. */
  root?: ShellBreadcrumbItem
}

export interface ShellLocation {
  /** The trail for `AppShellMainHeader`. */
  breadcrumbs: ShellBreadcrumbItem[]
  /** The navigation item the address belongs to; `parent` is the title of the item that holds it. */
  current: { href: string; parent?: string; title: string } | undefined
  /** The same groups with `active` set, for `AppShellNav`. */
  navigation: ShellNavGroup[]
}

interface Candidate {
  href: string
  item: ShellNavItem | ShellNavSubItem
  parent?: string
}

const segmentsOf = (path: string) =>
  (path.split(/[?#]/)[0] ?? '').split('/').filter(Boolean)

/** How well a link covers the address: its number of segments, `0` for the home page itself, `-1` for no match. */
function scoreOf(href: string, address: readonly string[]): number {
  if (!href.startsWith('/')) return -1
  const link = segmentsOf(href)
  if (link.length === 0) return address.length === 0 ? 0 : -1
  return link.every((segment, index) => segment === address[index])
    ? link.length
    : -1
}

const candidatesOf = (groups: readonly ShellNavGroup[]): Candidate[] =>
  groups.flatMap(({ items }) =>
    items.flatMap((item) => [
      ...(item.href === undefined ? [] : [{ href: item.href, item }]),
      ...(item.items ?? []).map((sub) => ({
        href: sub.href,
        item: sub,
        parent: item.title,
      })),
    ]),
  )

/**
 * Reads the address against the navigation: which item is active and the trail to it. The longest link that the address starts with wins, and the first of a tie.
 * It only compares text, so the app keeps its router and gives the path.
 */
export function resolveShellLocation({
  groups,
  page,
  pathname,
  root,
}: ShellLocationInput): ShellLocation {
  const address = segmentsOf(pathname)
  let winner: Candidate | undefined
  let best = -1
  for (const candidate of candidatesOf(groups)) {
    const score = scoreOf(candidate.href, address)
    if (score > best) {
      best = score
      winner = candidate
    }
  }

  const holds = (item: ShellNavItem) =>
    item === winner?.item || Boolean(item.items?.some(isWinner))
  const isWinner = (item: ShellNavSubItem) => item === winner?.item

  return {
    breadcrumbs: [
      ...(root ? [root] : []),
      ...(winner?.parent === undefined ? [] : [{ label: winner.parent }]),
      ...(winner
        ? [
            page === undefined
              ? { label: winner.item.title }
              : { href: winner.href, label: winner.item.title },
          ]
        : []),
      ...(page === undefined ? [] : [{ label: page }]),
    ],
    current: winner && {
      href: winner.href,
      ...(winner.parent === undefined ? {} : { parent: winner.parent }),
      title: winner.item.title,
    },
    navigation: groups.map((group) => ({
      ...group,
      items: group.items.map((item) => ({
        ...item,
        active: holds(item),
        ...(item.items
          ? {
              items: item.items.map((sub) => ({
                ...sub,
                active: isWinner(sub),
              })),
            }
          : {}),
      })),
    })),
  }
}
