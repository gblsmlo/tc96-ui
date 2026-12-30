import { expect, test } from 'bun:test'
import type { ShellNavGroup } from '../core'
import { resolveShellLocation } from './resolve-shell-location'

const groups: ShellNavGroup[] = [
  {
    items: [
      { href: '/', title: 'Home' },
      { href: '/crm', title: 'CRM' },
      { href: '/crm/leads', title: 'Leads' },
      {
        items: [
          { href: '/contacts/people', title: 'People' },
          { href: '/contacts/companies', title: 'Companies' },
        ],
        title: 'Contacts',
      },
    ],
  },
]

const activeAt = (pathname: string) =>
  resolveShellLocation({ groups, pathname }).navigation.flatMap(({ items }) =>
    items.flatMap((item) => [
      ...(item.active ? [item.title] : []),
      ...(item.items ?? []).filter((sub) => sub.active).map((sub) => sub.title),
    ]),
  )

test.each([
  ['/crm', ['CRM']],
  ['/crm/leads/42', ['Leads']],
  ['/crm/leads?sort=name', ['Leads']],
  ['/crm-report', []],
  ['/contacts/people/7', ['Contacts', 'People']],
  ['/', ['Home']],
  ['/unknown', []],
])('at %s the active items are %p', (pathname, active) => {
  expect(activeAt(pathname)).toEqual(active)
})

test('the trail goes from the group of pages to the current one', () => {
  expect(
    resolveShellLocation({ groups, pathname: '/contacts/people' }).breadcrumbs,
  ).toEqual([{ label: 'Contacts' }, { label: 'People' }])
})

test('a page under an item ends the trail and links the item', () => {
  expect(
    resolveShellLocation({
      groups,
      page: 'Ana Lima',
      pathname: '/contacts/people/7',
    }).breadcrumbs,
  ).toEqual([
    { label: 'Contacts' },
    { href: '/contacts/people', label: 'People' },
    { label: 'Ana Lima' },
  ])
})

test('the root comes first, also at an address outside the navigation', () => {
  const root = { label: 'Settings' }

  expect(
    resolveShellLocation({ groups, pathname: '/crm', root }).breadcrumbs,
  ).toEqual([root, { label: 'CRM' }])
  expect(
    resolveShellLocation({ groups, page: 'Tags', pathname: '/tags', root }),
  ).toMatchObject({
    breadcrumbs: [root, { label: 'Tags' }],
    current: undefined,
  })
})
