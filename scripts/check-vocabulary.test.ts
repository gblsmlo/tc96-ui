import { expect, test } from 'bun:test'
import { findInSource, withoutExceptions } from './check-vocabulary'

const rules = (source: string) =>
  findInSource('fixture.ts', source).map(({ rule }) => rule)

test('a reserved status icon outside the vocabulary fails', () => {
  expect(
    rules("import { CircleHalfIcon } from '@phosphor-icons/react'"),
  ).toEqual(['CircleHalfIcon is reserved to the vocabulary'])
})

test('a removed catalog name fails', () => {
  expect(rules('const icon = propertyDisplayIcons.status')).toEqual([
    'propertyDisplayIcons moved to @tc96/primitives/lib/vocabulary',
  ])
})

test('a status option with its own tone fails', () => {
  expect(
    rules("const done = { label: 'Pronto', tone: 'success', value: 'done' }"),
  ).toEqual(["the tone of 'done' comes from the vocabulary"])
})

test('a status map keyed by status with its own color fails', () => {
  expect(
    rules("const map = { todo: { color: 'var(--info)', label: 'Aberto' } }"),
  ).toEqual(["the tone of 'todo' comes from the vocabulary"])
})

test('a hand-written status label fails', () => {
  expect(
    rules("const labels = { done: 'Concluída', review: 'Revisar' }"),
  ).toEqual(["the label of 'done' comes from the vocabulary"])
})

test('a status and label tuple fails', () => {
  expect(rules("const statuses = [['todo', 'A fazer']]")).toEqual([
    "the option 'todo' comes from the vocabulary",
  ])
})

test('a density option named like a priority passes', () => {
  expect(
    rules(
      "const density = [{ label: 'Baixa', value: 'short' }, { label: 'Média', value: 'medium' }, { label: 'Alta', value: 'tall' }]",
    ),
  ).toEqual([])
})

test('a priority option among priority siblings fails', () => {
  expect(
    rules(
      "const priorities = [{ label: 'Alta', value: 'high' }, { label: 'Baixa', value: 'low' }]",
    ),
  ).toEqual([
    "the option 'high' comes from the vocabulary",
    "the option 'low' comes from the vocabulary",
  ])
})

test('a chart part with id none passes', () => {
  expect(
    rules(
      "const parts = [{ color: 'var(--foreground)', id: 'none', label: 'Lost' }]",
    ),
  ).toEqual([])
})

test('a vocabulary reference passes', () => {
  expect(
    rules(
      "const done = { ...statusAppearance.done, label: statusLabels.done, value: 'done' }",
    ),
  ).toEqual([])
})

test('an exception drops only the matching file and rule', () => {
  const found = [
    {
      file: 'a.ts',
      line: 1,
      rule: 'CircleHalfIcon is reserved to the vocabulary',
    },
    {
      file: 'b.ts',
      line: 1,
      rule: 'CircleHalfIcon is reserved to the vocabulary',
    },
  ]
  expect(
    withoutExceptions(found, [
      { file: 'a.ts', match: 'CircleHalfIcon', reason: 'theme' },
    ]),
  ).toEqual([found[1]])
})

const inFinance = 'packages/blocks/src/data/finance/finance-x.tsx'
const inSibling = 'packages/blocks/src/data/finance-extra/finance-x.tsx'
const rulesIn = (file: string, source: string) =>
  findInSource(file, source).map(({ rule }) => rule)

const adopted = 'packages/blocks/src/data/finance/labels.ts'

const adoptedRules = (source: string) =>
  findInSource(adopted, source).map(({ rule }) => rule)

test('a property label written as a literal in an adopted block fails', () => {
  expect(adoptedRules("const columns = { account: 'Conta' }")).toEqual([
    "the property label 'Conta' comes from the vocabulary",
  ])
})

test('a column label under another key fails in finance and legal', () => {
  expect(adoptedRules("const columns = { title: 'Cliente' }")).toEqual([
    "the property label 'Cliente' comes from the vocabulary",
  ])
})

test('a label option fails in an adopted block', () => {
  expect(
    adoptedRules("const filter = { id: 'account', label: 'Conta' }"),
  ).toEqual(["the property label 'Conta' comes from the vocabulary"])
})

test('a property label literal fails in every data domain', () => {
  for (const file of [
    'packages/blocks/src/data/inbox/inbox-1/inbox-1-definition.ts',
    'packages/blocks/src/data/documents/shared/documents-definition.ts',
    'packages/blocks/src/data/revenue/labels.ts',
  ])
    expect(rulesIn(file, "const columns = { due: 'Vencimento' }")).toEqual([
      "the property label 'Vencimento' comes from the vocabulary",
    ])
  expect(
    rulesIn(
      'packages/blocks/src/data/inbox/inbox-1/inbox-1.tsx',
      "const probe = { label: 'Outra conta' }",
    ),
  ).toEqual(["'Outra conta' is not a vocabulary term"])
  expect(
    rulesIn(
      'packages/blocks/src/data/documents/documents-1/documents-1.tsx',
      "const probe = { label: 'Tipo' }",
    ),
  ).toEqual(["the property label 'Tipo' comes from the vocabulary"])
})

test('a column label under another key passes outside finance and legal', () => {
  expect(
    rulesIn(
      'packages/blocks/src/data/inbox/inbox-1/inbox-1-definition.ts',
      "const origins = { deadline: 'Prazo', header: 'Vencimento' }",
    ),
  ).toEqual([])
})

test('the same property label outside the data domains passes', () => {
  expect(
    findInSource(
      'apps/storybook/src/patterns/data-grid/data.ts',
      "const column = { label: 'Conta' }",
    ),
  ).toEqual([])
})

test('free text next to a property name in another key outside finance and legal passes', () => {
  expect(
    findInSource(
      'packages/blocks/src/data/shared/labels.ts',
      "const client = { name: 'Cliente' }",
    ),
  ).toEqual([])
})

test('a domain state label in an adopted block fails', () => {
  expect(
    adoptedRules("const labels = { settled: 'Pago', open: 'Em aberto' }"),
  ).toEqual(['status and priority labels come from the vocabulary'])
})

test('a domain state tone fails in an adopted block and passes elsewhere', () => {
  const source =
    "const option = { label: 'Pago', tone: 'success', value: 'paid' }"
  expect(adoptedRules(source)).toEqual([
    "the tone of 'paid' comes from the vocabulary",
  ])
  expect(rules(source)).toEqual([])
})

test('the banned synonyms fail', () => {
  expect(
    adoptedRules(
      "const labels = { counterpartAccount: 'Outra conta', settled: 'Quitado', done: 'Liquidado' }",
    ),
  ).toEqual([
    "'Outra conta' is not a vocabulary term",
    "'Quitado' is not a vocabulary term",
    "'Liquidado' is not a vocabulary term",
  ])
})

test('the old status icon of the columns is reserved', () => {
  expect(
    rules("import { CircleHalfTiltIcon } from '@phosphor-icons/react'"),
  ).toEqual(['CircleHalfTiltIcon is reserved to the vocabulary'])
})

test('a vocabulary reference passes in an adopted block', () => {
  expect(
    adoptedRules(
      'const labels = { account: propertyLabels.account, settled: stateLabels.paid }',
    ),
  ).toEqual([])
})

test('Pagador and Situação are not vocabulary terms in the scoped folders', () => {
  expect(rulesIn(inFinance, "const a = { label: 'Pagador' }")).toEqual([
    "'Pagador' is not a vocabulary term",
  ])
  expect(rulesIn(inFinance, "const a = { column: 'Situação' }")).toEqual([
    "'Situação' is not a vocabulary term",
  ])
})

test('a different string that contains the word passes', () => {
  expect(
    rulesIn(inFinance, "const a = { label: 'Pagador da sucumbência' }"),
  ).toEqual([])
})

test('an icon that is a vocabulary icon must come from the vocabulary', () => {
  expect(
    rulesIn(inFinance, "import { BankIcon } from '@phosphor-icons/react'"),
  ).toEqual(['BankIcon is the vocabulary icon of accountTypeIcons.bank'])
  expect(
    rulesIn(
      inFinance,
      "import { ArrowUpRightIcon } from '@phosphor-icons/react'",
    ),
  ).toEqual([
    'ArrowUpRightIcon is the vocabulary icon of directionAppearance.out',
  ])
  expect(
    rulesIn(inFinance, "import { DotsThreeIcon } from '@phosphor-icons/react'"),
  ).toEqual([])
})

test('the same icon import is free outside the scoped folders', () => {
  expect(
    rulesIn(inSibling, "import { BankIcon } from '@phosphor-icons/react'"),
  ).toEqual([])
})

test('Pagador is not a vocabulary term in any data domain', () => {
  expect(rulesIn(inSibling, "const a = { label: 'Pagador' }")).toEqual([
    "'Pagador' is not a vocabulary term",
  ])
})
