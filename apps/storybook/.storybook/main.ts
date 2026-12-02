import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'
import remarkGfm from 'remark-gfm'
import { storySourcePlugin } from './story-source-plugin.ts'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    '@storybook/addon-mcp',
    'msw-storybook-addon',
  ],
  staticDirs: ['../public'],
  features: {
    componentsManifest: true,
    docgenServer: false,
  },
  // O autodocs vem da tag `autodocs` no preview.ts; aqui só o nome da página.
  docs: {
    defaultName: 'Doc',
  },
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  // react-docgen does not follow imported types, so components that take Base UI
  // props would get an empty table. Base UI's own JSDoc is kept; React's DOM
  // attributes are dropped. The docgen documents only files that are in both its
  // tsconfig and its `include` globs; `packages/ui` is outside this app, so each
  // lists it (the glob by absolute path, since one with `..` matches nothing).
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      tsconfigPath: fileURLToPath(
        new URL('./tsconfig.docgen.json', import.meta.url),
      ),
      include: [
        '**/*.tsx',
        `${fileURLToPath(new URL('../../../packages/ui/src', import.meta.url))}/**/*.tsx`,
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
}

export default config
