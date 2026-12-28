import { describe, expect, it } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import {
  accountRoleLabels,
  accountTypeLabels,
  emptyValueLabels,
  paymentMethodLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { finance1Definition } from './finance-1/finance-1-definition'
import { finance1Parts } from './finance-1/finance-1-parts'
import { finance2Definition } from './finance-2/finance-2-definition'
import { finance2Parts } from './finance-2/finance-2-parts'
import { finance3Definition } from './finance-3/finance-3-definition'
import { finance3Parts } from './finance-3/finance-3-parts'
import { finance4Definition } from './finance-4/finance-4-definition'
import { finance4Parts } from './finance-4/finance-4-parts'
import { finance5Definition } from './finance-5/finance-5-definition'
import { finance5Parts } from './finance-5/finance-5-parts'
import { finance6Definition } from './finance-6/finance-6-definition'
import { finance6Parts } from './finance-6/finance-6-parts'
import { finance7Definition } from './finance-7/finance-7-definition'
import { finance7Parts } from './finance-7/finance-7-parts'
import { finance8Definition } from './finance-8/finance-8-definition'
import { finance8Parts } from './finance-8/finance-8-parts'
import { finance9Definition } from './finance-9/finance-9-definition'
import { finance9Parts } from './finance-9/finance-9-parts'
import { finance10Definition } from './finance-10/finance-10-definition'
import { finance10Parts } from './finance-10/finance-10-parts'
import { finance11Definition } from './finance-11/finance-11-definition'
import { finance11Parts } from './finance-11/finance-11-parts'
import { finance12Definition } from './finance-12/finance-12-definition'
import { finance12Parts } from './finance-12/finance-12-parts'
import { finance13Definition } from './finance-13/finance-13-definition'
import { finance13Parts } from './finance-13/finance-13-parts'
import {
  financeAccountTypeLabels,
  financeInvoiceStateLabels,
  financePaymentMethodLabels,
  financeStateLabels,
  financeTerms,
} from './shared/finance-labels'

const definitions = {
  'finance-1': finance1Definition,
  'finance-2': finance2Definition,
  'finance-3': finance3Definition,
  'finance-4': finance4Definition,
  'finance-5': finance5Definition,
  'finance-6': finance6Definition,
  'finance-7': finance7Definition,
  'finance-8': finance8Definition,
  'finance-9': finance9Definition,
  'finance-10': finance10Definition,
  'finance-11': finance11Definition,
  'finance-12': finance12Definition,
  'finance-13': finance13Definition,
} as const

const partsOf = {
  'finance-1': finance1Parts,
  'finance-2': finance2Parts,
  'finance-3': finance3Parts,
  'finance-4': finance4Parts,
  'finance-5': finance5Parts,
  'finance-6': finance6Parts,
  'finance-7': finance7Parts,
  'finance-8': finance8Parts,
  'finance-9': finance9Parts,
  'finance-10': finance10Parts,
  'finance-11': finance11Parts,
  'finance-12': finance12Parts,
  'finance-13': finance13Parts,
} as const

type FinanceBlock = keyof typeof definitions

const blocks = Object.keys(definitions) as FinanceBlock[]

const scanners = {
  ts: new Bun.Transpiler({ loader: 'ts' }),
  tsx: new Bun.Transpiler({ loader: 'tsx' }),
}

const renderingModule = /^(react|react-dom)(\/|$)|^@phosphor-icons\//

const packageNameOf = (specifier: string) =>
  specifier
    .split('/')
    .slice(0, specifier.startsWith('@') ? 2 : 1)
    .join('/')

function isBuiltOnReact(specifier: string, importer: string): boolean {
  if (/^(node|bun):/.test(specifier)) return false
  const name = packageNameOf(specifier)
  let directory = dirname(Bun.resolveSync(specifier, dirname(importer)))
  while (directory !== dirname(directory)) {
    const manifestPath = join(directory, 'package.json')
    if (existsSync(manifestPath)) {
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
      if (manifest.name === name)
        return [manifest.dependencies, manifest.peerDependencies].some(
          (dependencies) =>
            dependencies !== undefined &&
            ('react' in dependencies || 'react-dom' in dependencies),
        )
    }
    directory = dirname(directory)
  }
  return false
}

function renderingCodeReachedFrom(entry: string): string[] {
  const seen = new Set<string>()
  const found: string[] = []
  const visit = (file: string, chain: readonly string[]) => {
    if (seen.has(file)) return
    seen.add(file)
    const path = [...chain, basename(file)]
    const isComponentFile = file.endsWith('.tsx')
    if (isComponentFile) found.push(`${path.join(' → ')} is a component file`)
    const scanner = isComponentFile ? scanners.tsx : scanners.ts
    for (const { path: specifier } of scanner.scanImports(
      readFileSync(file, 'utf8'),
    )) {
      if (renderingModule.test(specifier)) {
        found.push(`${path.join(' → ')} imports ${specifier}`)
      } else if (specifier.startsWith('.') || specifier.startsWith('@tc96/')) {
        visit(Bun.resolveSync(specifier, dirname(file)), path)
      } else if (isBuiltOnReact(specifier, file)) {
        found.push(
          `${path.join(' → ')} imports ${specifier}, a package built on React`,
        )
      }
    }
  }
  visit(Bun.fileURLToPath(new URL(entry, import.meta.url)), [])
  return found
}

function iconsNamedBy(definition: CollectionDefinition): string[] {
  const named = [
    ...definition.columns.map((column) => column.icon),
    ...Object.values(definition.filters ?? {}).map((filter) => filter.icon),
    ...Object.values(definition.actions ?? {}).map((action) => action.icon),
  ]
  return [
    ...new Set(named.filter((icon): icon is string => icon !== undefined)),
  ]
}

describe('finance definitions', () => {
  for (const block of blocks) {
    it(`loads the ${block} definition without React, components or icons`, () => {
      expect(
        renderingCodeReachedFrom(`./${block}/${block}-definition.ts`),
      ).toEqual([])
    })
  }

  for (const block of blocks) {
    it(`draws exactly the ids the ${block} definition declares`, () => {
      const definition: CollectionDefinition = definitions[block]
      const parts = partsOf[block] as unknown as {
        cells: Record<string, unknown>
        icons: Record<string, unknown>
      }
      const sorted = (ids: readonly string[]) => [...ids].sort()
      expect({
        block,
        cells: sorted(Object.keys(parts.cells)),
      }).toEqual({
        block,
        cells: sorted(definition.columns.map((column) => column.id)),
      })
      const missingIcons = iconsNamedBy(definition).filter(
        (icon) => !(icon in parts.icons),
      )
      expect({ block, missingIcons }).toEqual({ block, missingIcons: [] })
    })
  }

  it('repeats the vocabulary labels it cannot import', () => {
    const widen = (value: object): unknown => value
    expect(widen(financeTerms)).toEqual({
      account: propertyLabels.account,
      amount: propertyLabels.amount,
      balance: propertyLabels.balance,
      case: propertyLabels.case,
      category: propertyLabels.category,
      charge: propertyLabels.charge,
      client: propertyLabels.client,
      counterpartAccount: accountRoleLabels.counterpart(propertyLabels.account),
      date: propertyLabels.schedule,
      due: propertyLabels.due,
      entryKind: propertyLabels.entryKind,
      feeType: propertyLabels.feeType,
      id: propertyLabels.id,
      method: propertyLabels.method,
      noAccount: emptyValueLabels.display(propertyLabels.account),
      noCategory: emptyValueLabels.display(propertyLabels.category),
      noCharge: emptyValueLabels.display(propertyLabels.charge),
      owner: propertyLabels.owner,
      status: propertyLabels.status,
      type: propertyLabels.type,
      unassigned: emptyValueLabels.display(propertyLabels.owner),
    })
    expect(widen(financeStateLabels)).toEqual({
      canceled: statusLabels.canceled,
      failed: stateLabels.failed,
      open: stateLabels.open,
      overdue: stateLabels.overdue,
      paid: stateLabels.paid,
      paused: stateLabels.paused,
      pending: stateLabels.pending,
      refunded: stateLabels.refunded,
      renegotiated: stateLabels.renegotiated,
    })
    expect(widen(financeInvoiceStateLabels)).toMatchObject({
      closed: stateLabels.closed,
      open: stateLabels.open,
      overdue: stateLabels.overdue,
      paid: stateLabels.paid,
    })
    expect(widen(financeAccountTypeLabels)).toEqual(accountTypeLabels)
    expect(widen(financePaymentMethodLabels)).toEqual(paymentMethodLabels)
  })

  it('shows the vocabulary property labels in every column that names a property', () => {
    const columnsOf = (block: FinanceBlock): unknown =>
      definitions[block].labels.columns
    expect(columnsOf('finance-1')).toMatchObject({
      account: propertyLabels.account,
      amount: propertyLabels.amount,
      case: propertyLabels.case,
      category: propertyLabels.category,
      client: propertyLabels.client,
      due: propertyLabels.due,
      feeType: propertyLabels.feeType,
      owner: propertyLabels.owner,
      situation: propertyLabels.status,
    })
    expect(columnsOf('finance-2')).toMatchObject({
      amount: propertyLabels.amount,
      charge: propertyLabels.charge,
      due: propertyLabels.due,
      title: propertyLabels.client,
    })
    expect(columnsOf('finance-3')).toMatchObject({
      amount: propertyLabels.amount,
      balance: propertyLabels.balance,
      category: propertyLabels.category,
      counterpartAccount: accountRoleLabels.counterpart(propertyLabels.account),
      kind: propertyLabels.type,
    })
    expect(columnsOf('finance-4')).toMatchObject({
      amount: propertyLabels.amount,
      client: propertyLabels.client,
      method: propertyLabels.method,
      status: propertyLabels.status,
    })
    expect(columnsOf('finance-5')).toMatchObject({
      balance: propertyLabels.balance,
      title: propertyLabels.client,
    })
  })
})
