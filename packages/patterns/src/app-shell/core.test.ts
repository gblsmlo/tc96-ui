import { expect, test } from 'bun:test'
import { defaultShellLabels, resolveShellLabels, toShellRoutes } from './core'

test('labels override only the texts that were passed', () => {
  expect(resolveShellLabels({ search: 'Procurar' })).toEqual({
    ...defaultShellLabels,
    search: 'Procurar',
  })
})

test('the search lists linked items and sub items, without empty groups', () => {
  expect(
    toShellRoutes([
      {
        items: [
          { href: '/', title: 'Painel' },
          {
            items: [{ href: '/contacts', title: 'Pessoas' }],
            title: 'Contatos',
          },
        ],
        label: 'Plataforma',
      },
      { items: [{ title: 'Sem link' }], label: 'Vazio' },
    ]),
  ).toEqual([
    {
      items: [
        { label: 'Painel', value: '/' },
        { label: 'Contatos / Pessoas', value: '/contacts' },
      ],
      value: 'Plataforma',
    },
  ])
})
