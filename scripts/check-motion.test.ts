import { expect, test } from 'bun:test'
import { findInSource, withoutExceptions } from './check-motion'

const matches = (source: string) =>
  findInSource('fixture.tsx', source).map(({ match }) => match)

test('a layer from 50 up or an arbitrary z-index fails', () => {
  expect(matches('<div className="z-50 z-60 z-[100] -z-[2]" />')).toEqual([
    'z-50',
    'z-60',
    'z-[100]',
    '-z-[2]',
  ])
})

test('local layers below 50 and the layer tokens pass', () => {
  expect(
    matches('<div className="z-0 z-1 z-10 z-40 -z-10 z-overlay z-toast" />'),
  ).toEqual([])
})

test('a duration in milliseconds or arbitrary fails, zero and tokens pass', () => {
  expect(
    matches(
      '<div className="duration-200 duration-[3s] duration-0 duration-fast duration-slow" />',
    ),
  ).toEqual(['duration-200', 'duration-[3s]'])
})

test('an arbitrary easing fails, the easing tokens pass', () => {
  expect(
    matches(
      '<div className="ease-[cubic-bezier(0,0,1,1)] ease-out ease-spring ease-linear" />',
    ),
  ).toEqual(['ease-[cubic-bezier(0,0,1,1)]'])
})

test('a recorded exception passes only in its file', () => {
  const found = findInSource('a.tsx', '<div className="z-50" />')
  const exceptions = [{ file: 'b.tsx', match: 'z-50', reason: 'local' }]
  expect(withoutExceptions(found, exceptions)).toHaveLength(1)
  expect(
    withoutExceptions(found, [{ ...exceptions[0], file: 'a.tsx' }]),
  ).toHaveLength(0)
})
