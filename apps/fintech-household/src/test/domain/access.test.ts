import { expect, test } from 'vitest'
import {
  canManage,
  canWrite,
  inviteStatus,
  visibleWorkspaces,
} from '../../domain/access.ts'
import type { OrganizationKind, Workspace } from '../../domain/types.ts'

const workspace = (values: Partial<Workspace>): Workspace => ({
  id: 'home',
  kind: 'home',
  monthStartDay: 1,
  name: 'Casa',
  organizationId: 'org',
  ownerId: null,
  split: null,
  ...values,
})

const workspaces = [
  workspace({}),
  workspace({ id: 'of-helena', kind: 'separate', ownerId: 'helena' }),
  workspace({ id: 'of-caio', kind: 'separate', ownerId: 'caio' }),
  workspace({ id: 'other-home', organizationId: 'other' }),
  workspace({
    id: 'helena-elsewhere',
    kind: 'separate',
    organizationId: 'other',
    ownerId: 'helena',
  }),
]

const seen = (personId: string, kind: OrganizationKind = 'family') =>
  visibleWorkspaces({
    organization: { id: 'org', kind },
    personId,
    workspaces,
  }).map(({ id }) => id)

test('AC-1: each person sees the home and their own separate workspaces', () => {
  expect(seen('helena')).toEqual(['home', 'of-helena'])
  expect(seen('caio')).toEqual(['home', 'of-caio'])
  expect(seen('lucia')).toEqual(['home'])
})

test('AC-1: a solo organization has only separate workspaces', () => {
  expect(seen('helena', 'solo')).toEqual(['of-helena'])
})

test('AC-2: the owner and a member write, and only the owner manages', () => {
  expect([canWrite('owner'), canWrite('member'), canWrite('viewer')]).toEqual([
    true,
    true,
    false,
  ])
  expect([
    canManage('owner'),
    canManage('member'),
    canManage('viewer'),
  ]).toEqual([true, false, false])
})

test('AC-4: only a pending invite expires, after its last day', () => {
  const pending = { expiresOn: '2026-12-23', status: 'pending' } as const
  expect(inviteStatus(pending, '2026-12-23')).toBe('pending')
  expect(inviteStatus(pending, '2026-12-24')).toBe('expired')
  expect(inviteStatus({ ...pending, status: 'accepted' }, '2026-12-24')).toBe(
    'accepted',
  )
  expect(inviteStatus({ ...pending, status: 'revoked' }, '2026-12-24')).toBe(
    'revoked',
  )
})
