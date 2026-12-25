import { defineMain } from '@storybook/react-vite/node'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import remarkGfm from 'remark-gfm'
import { storySourcePlugin } from './story-source-plugin.ts'

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook/addon-mcp'),
  ],
  staticDirs: ['../public'],
  features: {
    componentsManifest: true,
  },
  // O autodocs vem da tag `autodocs` no preview.ts; aqui só o nome da página.
  docs: {
    defaultName: 'Doc',
  },
  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },
  // react-docgen does not follow imported types, so components that take Base UI
  // props would get an empty table. Base UI's own JSDoc is kept; React's DOM
  // attributes are dropped. The docgen documents only files that are in both its
  // tsconfig and its `include` globs; `packages/primitives`, `packages/patterns`
  // and `packages/blocks` are outside this app, so each lists them (the glob by
  // absolute path, since one with `..` matches nothing).
  typescript: {
    docgenTsconfig: fileURLToPath(
      new URL('./tsconfig.docgen.json', import.meta.url),
    ),
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      tsconfigPath: fileURLToPath(
        new URL('./tsconfig.docgen.json', import.meta.url),
      ),
      include: [
        '**/*.tsx',
        `${fileURLToPath(new URL('../../../packages/primitives/src', import.meta.url))}/**/*.tsx`,
        `${fileURLToPath(new URL('../../../packages/patterns/src', import.meta.url))}/**/*.tsx`,
        `${fileURLToPath(new URL('../../../packages/blocks/src', import.meta.url))}/**/*.tsx`,
      ],
      propFilter: (prop) => {
        const file = prop.parent?.fileName
        return !file?.includes('node_modules') || file.includes('@base-ui')
      },
    },
  },
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), storySourcePlugin()],
  }),
  storySorts: [
    (a, b) => {
      if (a.title === b.title && a.type !== b.type)
        return a.type === 'docs' ? -1 : 1
      const roots = [
        'Introduction',
        'Foundations',
        'Primitives',
        'Patterns',
        'Blocks',
      ]
      const rootA = a.title.split('/')[0] ?? ''
      const rootB = b.title.split('/')[0] ?? ''
      const rankA = roots.includes(rootA) ? roots.indexOf(rootA) : roots.length
      const rankB = roots.includes(rootB) ? roots.indexOf(rootB) : roots.length
      if (rankA !== rankB) return rankA - rankB
      const byFolder = rootA.localeCompare(rootB)
      if (byFolder !== 0) return byFolder
      const aDoc = /^[^/]+\/Doc$/.test(a.title)
      if (aDoc !== /^[^/]+\/Doc$/.test(b.title)) return aDoc ? -1 : 1
      if (rootA !== 'Introduction') {
        const folderA = a.title.split('/')[1] ?? ''
        const folderB = b.title.split('/')[1] ?? ''
        if (folderA !== folderB && folderA === 'Overview') return -1
        if (folderA !== folderB && folderB === 'Overview') return 1
        const bySubfolder = folderA.localeCompare(folderB)
        if (bySubfolder !== 0) return bySubfolder
      }
      if (b.title.startsWith(`${a.title}/`)) return -1
      if (a.title.startsWith(`${b.title}/`)) return 1
      const sections =
        rootA === 'Patterns'
          ? [
              'Default',
              'Compositions',
              'States',
              'Variants',
              'Sizes',
              'Layouts',
              'Behaviors',
              'Behavior',
            ]
          : [
              'API Reference',
              'Playground',
              'Stories',
              'Layouts',
              'Variants',
              'Sizes',
              'States',
              'Behaviors',
              'Behavior',
              'Usages',
            ]
      const partsA = a.title.split('/')
      const partsB = b.title.split('/')
      let depth = 0
      while (partsA[depth] !== undefined && partsA[depth] === partsB[depth])
        depth += 1
      if (depth >= 2) {
        const segmentA = partsA[depth] ?? ''
        const segmentB = partsB[depth] ?? ''
        if (segmentA === 'Doc') return -1
        if (segmentB === 'Doc') return 1
        if (segmentA === partsA[1]) return -1
        if (segmentB === partsB[1]) return 1
        const sectionA = sections.indexOf(segmentA)
        const sectionB = sections.indexOf(segmentB)
        const pageA = sectionA !== -1 && depth === partsA.length - 1
        const pageB = sectionB !== -1 && depth === partsB.length - 1
        if (pageA && sectionB === -1) return -1
        if (pageB && sectionA === -1) return 1
        if (sectionA !== -1 && sectionB !== -1) return sectionA - sectionB
        if (rootA === 'Blocks' && sectionA === -1 && sectionB === -1)
          return segmentA.localeCompare(segmentB, undefined, {
            numeric: true,
          })
      }
      return 0
    },
  ],
})

function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}
