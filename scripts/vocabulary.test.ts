import { expect, test } from 'bun:test'
import {
  accountRoleLabels,
  accountTypeIcons,
  defineStatusAppearance,
  directionAppearance,
  domainStateAppearance,
  domainStateCategory,
  emptyValueLabels,
  enVocabularyLabels,
  paymentMethodIcons,
  propertyIcons,
  propertyLabels,
  ptBRVocabularyLabels,
  statusAppearance,
  statusCategories,
} from '../packages/primitives/src/lib/vocabulary'

test('a domain state takes the appearance of its category', () => {
  expect(domainStateAppearance.paid).toBe(statusAppearance.done)
  expect(domainStateAppearance.overdue).toBe(statusAppearance.blocked)
  expect(defineStatusAppearance({ settled: 'paid', todo: 'todo' })).toEqual({
    settled: statusAppearance.done,
    todo: statusAppearance.todo,
  })
})

test('every domain state has a label in both languages', () => {
  for (const state of Object.keys(domainStateCategory)) {
    expect(ptBRVocabularyLabels.state[state as never]).toBeTruthy()
    expect(enVocabularyLabels.state[state as never]).toBeTruthy()
  }
})

test('derived account labels are built from the noun', () => {
  expect(accountRoleLabels.counterpart(propertyLabels.account)).toBe(
    'Conta de contrapartida',
  )
  expect(accountRoleLabels.origin(propertyLabels.account)).toBe(
    'Conta de origem',
  )
})

test('empty value texts are generated from the property label', () => {
  expect(emptyValueLabels.display(propertyLabels.account)).toBe('Sem conta')
  expect(emptyValueLabels.display(propertyLabels.owner)).toBe('Sem responsável')
  expect(emptyValueLabels.placeholder(propertyLabels.account)).toBe(
    'Escolher conta',
  )
})

test('no icon stands for two property keys', () => {
  const icons = Object.values(propertyIcons)
  expect(new Set(icons).size).toBe(icons.length)
})

test('an account type or payment method shares an icon only with the same object', () => {
  const properties = new Set<unknown>(Object.values(propertyIcons))
  const shared = [
    ...Object.entries(accountTypeIcons),
    ...Object.entries(paymentMethodIcons),
  ]
    .filter(([, icon]) => properties.has(icon))
    .map(([key]) => key)
  expect(shared).toEqual(['bank'])
  expect(accountTypeIcons.bank).toBe(propertyIcons.account)
  expect(accountTypeIcons.credit_card).toBe(paymentMethodIcons.card)
})

test('no icon of a direction is a property icon', () => {
  const properties = new Set<unknown>(Object.values(propertyIcons))
  for (const { icon } of Object.values(directionAppearance))
    expect(properties.has(icon)).toBe(false)
})

test('a status category is never also a domain state', () => {
  const states = new Set(Object.keys(domainStateCategory))
  expect(statusCategories.filter((category) => states.has(category))).toEqual(
    [],
  )
})

test('the two languages label the same property keys', () => {
  expect(Object.keys(enVocabularyLabels.property).sort()).toEqual(
    Object.keys(ptBRVocabularyLabels.property).sort(),
  )
  expect(enVocabularyLabels.property.dueDate).toBe('Due date')
  expect(enVocabularyLabels.property.due).toBe('Payment due')
})
