import { expect, test } from 'bun:test'
import * as phosphor from '@phosphor-icons/react'
import * as core from '../packages/core/src/vocabulary'
import {
  accountRoleLabels,
  accountTypeIcons,
  activityIcons,
  attachmentTypeAppearance,
  defineStatusAppearance,
  directionAppearance,
  domainStateAppearance,
  domainStateCategory,
  emptyValueLabels,
  enVocabularyLabels,
  paymentMethodIcons,
  priorityAppearance,
  propertyIcons,
  propertyLabels,
  referenceKindIcons,
  statusAppearance,
  statusCategories,
  viewSettingsIcons,
  visibilityIcons,
} from '../packages/primitives/src/lib/vocabulary'
import { vocabulary as ptBRVocabulary } from '../packages/locales/src/pt-BR/vocabulary'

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
    expect(ptBRVocabulary.state[state as never]).toBeTruthy()
    expect(enVocabularyLabels.state[state as never]).toBeTruthy()
  }
})

test('derived account labels are built from the noun', () => {
  expect(accountRoleLabels.counterpart(propertyLabels.account)).toBe(
    'Counterpart account',
  )
  expect(accountRoleLabels.origin(propertyLabels.account)).toBe(
    'Source account',
  )
})

test('empty value texts are generated from the property label', () => {
  expect(emptyValueLabels.display(propertyLabels.account)).toBe('No account')
  expect(emptyValueLabels.display(propertyLabels.owner)).toBe('No owner')
  expect(emptyValueLabels.placeholder(propertyLabels.account)).toBe(
    'Choose account',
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
    Object.keys(ptBRVocabulary.property).sort(),
  )
  expect(enVocabularyLabels.property.dueDate).toBe('Due date')
  expect(enVocabularyLabels.property.due).toBe('Payment due')
})

test('every icon is the one core names, which the native vocabulary draws too', () => {
  const iconOf = (name: string) => phosphor[name as keyof typeof phosphor]
  const names = {
    accountTypeIcons: [accountTypeIcons, core.accountTypeIconName],
    activityIcons: [activityIcons, core.activityIconName],
    paymentMethodIcons: [paymentMethodIcons, core.paymentMethodIconName],
    propertyIcons: [propertyIcons, core.propertyIconName],
    referenceKindIcons: [referenceKindIcons, core.referenceKindIconName],
    viewSettingsIcons: [viewSettingsIcons, core.viewSettingsIconName],
    visibilityIcons: [visibilityIcons, core.visibilityIconName],
  }
  for (const [group, [icons, expected]] of Object.entries(names))
    expect({ [group]: icons }).toEqual({
      [group]: Object.fromEntries(
        Object.entries(expected).map(([key, name]) => [key, iconOf(name)]),
      ),
    } as never)

  const appearances = {
    attachmentTypeAppearance: [
      attachmentTypeAppearance,
      core.attachmentTypeAppearanceData,
    ],
    directionAppearance: [directionAppearance, core.directionAppearanceData],
    priorityAppearance: [priorityAppearance, core.priorityAppearanceData],
    statusAppearance: [statusAppearance, core.statusAppearanceData],
  }
  for (const [group, [appearance, expected]] of Object.entries(appearances))
    expect({ [group]: appearance }).toEqual({
      [group]: Object.fromEntries(
        Object.entries(expected).map(([key, data]) => [
          key,
          { ...data, icon: iconOf(data.icon) },
        ]),
      ),
    } as never)
})
