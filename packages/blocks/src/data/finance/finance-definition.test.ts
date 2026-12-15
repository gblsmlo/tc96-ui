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
import {
  financeAccountTypeLabels,
  financePaymentMethodLabels,
  financeStateLabels,
  financeTerms,
} from './finance-labels'
import { financeParts } from './finance-parts'
import { financeViews } from './finance-views'
import type { FinanceContext } from './types'

const definitionFiles: Record<FinanceContext, string> = {
  clientMoney: './finance-client-money-definition.ts',
  entries: './finance-entries-definition.ts',
  payments: './finance-payments-definition.ts',
  receivables: './finance-receivables-definition.ts',
  statement: './finance-statement-definition.ts',
}

const contexts = Object.keys(definitionFiles) as FinanceContext[]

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
  for (const context of contexts) {
    it(`loads the ${context} definition without React, components or icons`, () => {
      expect(renderingCodeReachedFrom(definitionFiles[context])).toEqual([])
    })
  }

  for (const context of contexts) {
    it(`draws exactly the ids the ${context} definition declares`, () => {
      const definition: CollectionDefinition = financeViews[context]
      const parts = financeParts[context] as unknown as {
        cells: Record<string, unknown>
        icons: Record<string, unknown>
      }
      const sorted = (ids: readonly string[]) => [...ids].sort()
      expect({
        context,
        cells: sorted(Object.keys(parts.cells)),
      }).toEqual({
        context,
        cells: sorted(definition.columns.map((column) => column.id)),
      })
      const missingIcons = iconsNamedBy(definition).filter(
        (icon) => !(icon in parts.icons),
      )
      expect({ context, missingIcons }).toEqual({ context, missingIcons: [] })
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
      pending: stateLabels.pending,
      refunded: stateLabels.refunded,
      renegotiated: stateLabels.renegotiated,
    })
    expect(widen(financeAccountTypeLabels)).toEqual(accountTypeLabels)
    expect(widen(financePaymentMethodLabels)).toEqual(paymentMethodLabels)
  })

  it('shows the vocabulary property labels in every column that names a property', () => {
    const columnsOf = (context: FinanceContext): unknown =>
      financeViews[context].labels.columns
    expect(columnsOf('entries')).toMatchObject({
      account: propertyLabels.account,
      amount: propertyLabels.amount,
      case: propertyLabels.case,
      category: propertyLabels.category,
      client: propertyLabels.client,
      due: propertyLabels.due,
      feeType: propertyLabels.feeType,
      kind: propertyLabels.type,
      owner: propertyLabels.owner,
      situation: propertyLabels.status,
    })
    expect(columnsOf('receivables')).toMatchObject({
      amount: propertyLabels.amount,
      charge: propertyLabels.charge,
      due: propertyLabels.due,
      title: propertyLabels.client,
    })
    expect(columnsOf('statement')).toMatchObject({
      amount: propertyLabels.amount,
      balance: propertyLabels.balance,
      category: propertyLabels.category,
      counterpartAccount: accountRoleLabels.counterpart(propertyLabels.account),
      kind: propertyLabels.type,
    })
    expect(columnsOf('payments')).toMatchObject({
      amount: propertyLabels.amount,
      client: propertyLabels.client,
      method: propertyLabels.method,
      status: propertyLabels.status,
    })
    expect(columnsOf('clientMoney')).toMatchObject({
      balance: propertyLabels.balance,
      title: propertyLabels.client,
    })
  })
})
