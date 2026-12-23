import { describe, expect, test } from 'bun:test'
import {
  renderConsumerGuide,
  renderTemplateGuide,
  selectTemplate,
  type TemplateItem,
} from './template-graph'

const shop: TemplateItem = {
  graph: {
    edges: [
      { from: 'notes', kind: 'navigates', on: 'onAction:open', to: 'note' },
      { from: 'login', kind: 'navigates', on: 'onSubmit', to: 'notes' },
    ],
    goal: 'Write notes.',
    pages: [
      { graph: 'login.json', name: 'login', route: '/login' },
      { frame: 'AppShell', graph: 'n.json', name: 'notes', route: '/notes' },
      { frame: 'AppShell', graph: 'o.json', name: 'note', route: '/notes/$id' },
    ],
    template: 'shop-notes',
  },
  name: 'templates/shop-notes',
  pages: {
    login: {
      edges: [{ child: 'Login1', kind: 'contains', parent: 'PageLogin' }],
      goal: 'Sign in.',
      nodes: [
        { from: './page-login.tsx', id: 'PageLogin' },
        { from: '@tc96/blocks/auth/login-1', id: 'Login1' },
      ],
      page: 'PageLogin',
    },
    note: {
      edges: [
        { child: 'SingleShell', kind: 'contains', parent: 'PageNote' },
        { child: 'NoteDialog1', kind: 'contains', parent: 'SingleShell' },
      ],
      goal: 'Read a note.',
      nodes: [
        { from: './page-note.tsx', id: 'PageNote' },
        { from: '@tc96/ui/web', id: 'SingleShell' },
        { from: '@tc96/blocks/data/note-dialog-1', id: 'NoteDialog1' },
      ],
      page: 'PageNote',
    },
    notes: {
      edges: [
        { child: 'Notes1', kind: 'contains', parent: 'PageNotes' },
        {
          from: 'Notes1',
          kind: 'opens',
          on: 'onAction:create',
          to: 'NoteDialog1',
        },
        {
          from: 'Notes1',
          kind: 'alternative',
          to: 'Notes2',
          when: 'The notes have a cover.',
        },
      ],
      goal: 'Read the notes.',
      nodes: [
        { from: './page-notes.tsx', id: 'PageNotes' },
        { from: '@tc96/blocks/data/notes-1', id: 'Notes1' },
        { from: '@tc96/blocks/data/note-dialog-1', id: 'NoteDialog1' },
        { from: '@tc96/blocks/data/notes-2', id: 'Notes2' },
      ],
      page: 'PageNotes',
    },
  },
  type: 'tc96:template',
}

describe('selectTemplate', () => {
  test('takes the blocks of every page once, without the alternatives', () => {
    expect(selectTemplate('templates/shop-notes', [shop])).toEqual({
      blocks: ['login-1', 'notes-1', 'note-dialog-1'],
      pages: ['login', 'notes', 'note'],
      template: shop,
    })
  })

  test('takes the blocks of one page', () => {
    const { blocks, pages } = selectTemplate('templates/shop-notes/notes', [
      shop,
    ])
    expect(pages).toEqual(['notes'])
    expect(blocks).toEqual(['notes-1', 'note-dialog-1'])
  })

  test('names what exists when the template or the page does not', () => {
    expect(() => selectTemplate('templates/ghost', [shop])).toThrow(
      'Unknown template: templates/ghost. Templates: templates/shop-notes.',
    )
    expect(() => selectTemplate('templates/shop-notes/ghost', [shop])).toThrow(
      'Unknown page: templates/shop-notes/ghost. Pages of templates/shop-notes: login, notes, note.',
    )
  })
})

describe('renderTemplateGuide', () => {
  test('says where each part goes, what opens it and what can replace it', () => {
    const guide = renderTemplateGuide(
      selectTemplate('templates/shop-notes/notes', [shop]),
    )
    expect(guide).toStartWith(
      '# Assemble templates/shop-notes, page notes\n\nWrite notes.\n',
    )
    expect(guide).toContain('in the layout route around `/notes`.')
    expect(guide).toContain(
      "- `PageNotes` contains `Notes1`: `import { Notes1 } from '@tc96/blocks/data/notes-1'`",
    )
    expect(guide).toContain(
      '- `Notes1` opens `NoteDialog1` on `onAction:create`',
    )
    expect(guide).toContain(
      '- `Notes2` can take the place of `Notes1`. The notes have a cover. Install it with `tc96 add notes-2`.',
    )
    expect(guide).toContain('`tc96 add notes-1 note-dialog-1 --prompt`')
  })

  test('keeps of the navigation only what touches the chosen page', () => {
    const guide = renderTemplateGuide(
      selectTemplate('templates/shop-notes/login', [shop]),
    )
    expect(guide).toContain('- `PageLogin` leads to `PageNotes` on `onSubmit`.')
    expect(guide).not.toContain('`PageNote`')
    expect(guide).toContain('- No page here has an app frame.')
  })

  test('writes the imports of the consumer', () => {
    const guide = renderConsumerGuide(
      selectTemplate('templates/shop-notes', [shop]),
      (specifier) => specifier.replace('@tc96/blocks/data', '@app/blocks'),
    )
    expect(guide).toContain("import { Notes1 } from '@app/blocks/notes-1'")
    expect(guide).toContain("import { SingleShell } from '@tc96/ui/web'")
    expect(guide).toContain('`tc96 add notes-2`')
  })
})
