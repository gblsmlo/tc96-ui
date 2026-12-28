import {
  type StateSurfaceContractKind,
  stateSurfaceKindNames,
  stateSurfaceKindRoles,
} from '@tc96/core/contracts/state-surface'
import { expect, expectTypeOf, test } from 'bun:test'
import {
  STATE_SURFACE_KINDS,
  STATE_SURFACE_ROLES,
  type StateSurfaceKind,
} from './core'

test('the web surface has the kinds and the roles of the contract', () => {
  expect<readonly string[]>(STATE_SURFACE_KINDS).toEqual(stateSurfaceKindNames)
  expect(STATE_SURFACE_ROLES).toEqual(stateSurfaceKindRoles)
  expectTypeOf<StateSurfaceKind>().toEqualTypeOf<StateSurfaceContractKind>()
})
