# Storybook

O Storybook 11 gera a página `Doc` no servidor. O servidor lê o arquivo do componente com o compilador do TypeScript e preenche a tabela de props, os Controls e o painel de código. Os arquivos de página de um pattern estão em [`pattern-stories.md`](pattern-stories.md).

## Setup

O app é `apps/storybook`. Os arquivos de story casam com `src/**/*.stories.tsx` e `src/**/*.mdx`.

`features.componentsManifest` fica `true` em `.storybook/main.ts`. `docgenServer` permanece ligado, que é o padrão do Storybook 11. O manifesto, a tabela de props, os Controls e o painel de código vêm desse servidor.

`.storybook/preview.ts` define as tags `autodocs` e `test`, então um arquivo de story gera uma página `Doc`, salvo quando opta por não gerar. O nome da página é `Doc` (`docs.defaultName`). O componente da página é `DocsPage` (`.storybook/docs-page.tsx`), dentro de `ThemedDocsContainer`.

`typescript.reactDocgen: 'react-docgen-typescript'` em `main.ts` é o gerador anterior. Ele só roda com `features.docgenServer` em `false`, e o Storybook o remove na versão 12. `propFilter`, `tsconfig.docgen.json` e os globs de `include` pertencem a esse gerador. Eles não alimentam a página `Doc` enquanto o servidor permanece ligado.

## Stories

Um arquivo de story documenta um componente. A meta nomeia o componente pelo identificador e lista as partes na mesma meta.

```tsx
const meta = {
  component: Button,
  subcomponents: { ButtonIcon },
  args: { children: 'Save' },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
```

- `component` é o componente, escrito como `Button` ou `DataTable`. Uma chamada como `metaComponent(DataTable)` faz o servidor procurar um arquivo com esse nome, e a tabela de props fica vazia.
- As partes vão em `subcomponents`. Uma parte não ganha arquivo de story próprio.
- A primeira story é o estado padrão e passa `args`. Um controle que não é prop do componente fica em `argTypes`. O campo `component` não muda.
- Uma story que só testa define `tags: ['!dev', '!autodocs']`, então sai da barra e da página `Doc`. O `play` vem de `storybook/test`.
- Um arquivo aninhado, como `Patterns/DataTable/Layouts`, define `tags: ['!autodocs']` na meta. A página `Doc` existe só na raiz do componente. As páginas de um pattern estão em [`pattern-stories.md`](pattern-stories.md).

## Components

A descrição e o valor padrão na tabela de props vêm do JSDoc, em inglês, no componente exportado e em cada prop pública que ele mesmo declara. Uma prop repassada do Base UI fica com a descrição do Base UI. O mesmo texto não se repete em `argTypes`, numa tabela MDX nem em `parameters.docs.api`.

```tsx
export interface ButtonProps extends useRender.ComponentProps<'button'> {
  /** Visual weight: `default` is the filled primary action. */
  variant?: VariantProps<typeof buttonVariants>['variant']
}

/** A button for an action. Renders a `button` with `type="button"` unless `render` swaps the element. */
export function Button(props: ButtonProps): React.ReactElement
```

Uma prop sem JSDoc não tem descrição nem valor padrão na tabela.

## Documentation

A página `Doc` é gerada a partir do arquivo de story da raiz. `DocsPage` renderiza, nesta ordem, o título, o subtítulo, a descrição, a story principal, as props, o uso, as stories e a referência de API. O uso aparece quando a meta da raiz define `parameters.docs.usage`. A referência de API aparece quando ela define `parameters.docs.api`. Um componente no arquivo único de story descreve as partes no JSDoc e não define `parameters.docs.api`.

O bloco de props lê a entrada do servidor do `component`. Cada parte de `subcomponents` aparece sob o próprio título, lida dessa mesma entrada. As duas aparecem quando `component` é o identificador na meta da raiz, como em Stories.

## Log

- 2026-12-12. A página `Doc` é gerada pelo Storybook 11 no servidor. `component` é o identificador. As descrições vêm do JSDoc.
