import { expect, test } from 'bun:test'
import ts from 'typescript'
import { fixedTextsOf } from './fixed-texts'

const textsOf = (source: string) =>
  fixedTextsOf(
    ts.createSourceFile(
      'fixture.tsx',
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    ),
  ).map(({ text }) => text)

test('finds a text between tags, in an attribute, in a default and in a property', () => {
  expect(textsOf('const a = <p>Save changes</p>')).toEqual(['Save changes'])
  expect(textsOf('const a = <Icon aria-label="Close" />')).toEqual(['Close'])
  expect(textsOf("function A({ label = 'Close' }) {}")).toEqual(['Close'])
  expect(textsOf("const a = { title: 'All tasks' }")).toEqual(['All tasks'])
})

test('finds both sides of a condition and a text with a value in it', () => {
  expect(textsOf("const a = <p>{open ? 'Hide' : 'Show'}</p>")).toEqual([
    'Hide',
    'Show',
  ])
  expect(textsOf('const a = <A aria-label={`Move ${name}`} />')).toEqual([
    '`Move ${name}`',
  ])
})

test('leaves the texts of the provider, the names of keys and code values', () => {
  expect(textsOf('const a = <p>{texts.close}</p>')).toEqual([])
  expect(textsOf('const a = <kbd>Esc</kbd>')).toEqual([])
  expect(textsOf("const a = <A className='Big' label={labels.a} />")).toEqual(
    [],
  )
})
