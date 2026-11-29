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
    'propertyDisplayIcons moved to @tc96/ui/lib/vocabulary',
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
