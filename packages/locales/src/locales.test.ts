import { describe, expect, test } from 'bun:test'
import { join } from 'node:path'
import { Glob } from 'bun'
import { placeholdersOf, sampleOf, textsByPath } from './coverage'
import { en } from './en/index'
import { ptBR } from './pt-BR/index'

const languages = { 'pt-BR': ptBR }

/** Words Portuguese takes from English, names and symbols. */
const sameInEnglish: Readonly<
  Record<keyof typeof languages, readonly string[]>
> = {
  'pt-BR': [
    'patterns.assistant.labels.beta',
    'patterns.flowCanvas.stepName',
    'patterns.flowInspector.empty',
    'patterns.flowInspector.tabs.build',
    'patterns.flowInspector.tabs.logs',
    'patterns.flowInspector.tabs.status',
    'patterns.navbar.menuTitle',
    'patterns.properties.select.fallback',
    'patterns.properties.tags.count',
    'patterns.propertyNames.tags',
    'patterns.richTextEditor.link.button',
    'patterns.shell.workspaces',
    'vocabulary.paymentMethod.boleto',
    'vocabulary.paymentMethod.pix',
    'vocabulary.property.id',
    'vocabulary.property.status',
    'vocabulary.property.tags',
    'vocabulary.state.offline',
    'vocabulary.state.online',
    'vocabulary.status.backlog',
    'vocabulary.viewLayout.kanban',
    'vocabulary.viewSettings.filterCount',
  ],
}

const textsOf = ({ patterns, primitives, vocabulary }: typeof en) =>
  textsByPath({ patterns, primitives, vocabulary })

const english = textsOf(en)

describe.each(Object.entries(languages))('%s', (name, locale) => {
  const texts = textsOf(locale)

  test('has every text of the English locale, and no other', () => {
    expect([...texts.keys()].sort()).toEqual([...english.keys()].sort())
  })

  test('keeps the placeholders of each text', () => {
    const broken = [...english].filter(
      ([path, text]) =>
        typeof text === 'string' &&
        placeholdersOf(text).join() !==
          placeholdersOf(String(texts.get(path))).join(),
    )
    expect(broken.map(([path]) => path)).toEqual([])
  })

  test('leaves no text in English', () => {
    const same = [...english]
      .filter(([path, text]) => sampleOf(text) === sampleOf(texts.get(path)))
      .map(([path]) => path)
    expect(same).toEqual([...sameInEnglish[name as keyof typeof languages]])
  })
})

test('every English set of a primitive or a pattern is in the provider', async () => {
  const provided = new Set([...english.values()].map(sampleOf))
  const missing: string[] = []
  for (const layer of ['primitives', 'patterns']) {
    const root = join(import.meta.dir, `../../${layer}/src`)
    for (const file of new Glob('**/*.{ts,tsx}').scanSync(root)) {
      const source = await Bun.file(join(root, file)).text()
      const names = [
        ...source.matchAll(/^export const (default\w*(?:Labels|Texts))\b/gm),
      ].map(([, name = '']) => name)
      if (!names.length) continue
      const module = await import(join(root, file))
      for (const name of names)
        for (const [path, text] of textsByPath(module[name]))
          if (!provided.has(sampleOf(text)))
            missing.push(`${layer}/${file} ${name}.${path}`)
    }
  }
  expect(missing).toEqual([])
})
