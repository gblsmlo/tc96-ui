# TC96 Storybook

Catálogo visual interno para desenvolver e testar os patterns sobre os pacotes do
workspace. As stories importam os patterns de `@tc96/patterns` e os componentes de
UI por subpath, como `@tc96/primitives/button`. `packages/ui` é código do repositório, de origem COSS,
listado em `packages/ui/ui.manifest.json`. Utilitários sem interface, MDX e documentação conceitual pertencem ao
app Fumadocs em `apps/docs`.

O framework é `@storybook/react-vite`. Nenhum pattern nem story importa
`@tanstack/react-router`, então não há motivo para `@storybook/tanstack-react`;
se uma story passar a depender do router, essa escolha precisa ser revista.

Cada grupo de stories gera automaticamente uma entrada `Doc` por meio do
Storybook Autodocs. Props, Controls e descrições são derivados do componente e
dos metadados CSF; não devem existir stories manuais chamadas `Docs`.

Na raiz do workspace:

```sh
bun run storybook
bun run storybook:build
bun run storybook:test
bun run storybook:typecheck
bun run storybook:lint
```

`storybook:test` transforma as stories em testes Vitest e executa as interações
em Chromium pelo Playwright. O axe roda em cada story, e uma violação reprova o
teste; exceção só na própria story, com o motivo. O `bun run check` da raiz roda
todos, menos o servidor `storybook`. Node 22.12 ou mais novo, como pede o Vite; o
`.nvmrc` fixa o 24, usado na verificação.

O catálogo é organizado em dois grupos:

```text
UI
Patterns
```

`Patterns` reúne Collection Views (com a paginação), Properties, Toolbar e Action Bar.

## Collections nas stories

Uma story de `Blocks/Data` mantém o estado e os registros em memória, como o
`Default` de `Patterns/Collection`. `src/blocks/data/shared/collection-records.ts`
tem as duas contas que o app faz: `pageOfRecords`, com a visão, os filtros, a ordem, o
grupo e a página, e `applyRecordsAction`, com o que uma ação muda nos registros. Cada
block diz em `rules`, na fixture, os campos que elas leem.

Recarregar a página volta aos dados iniciais. Onde o app guarda a configuração está na
[Data Flow § 4](../../docs/foundations/data-flow.md#4-read-flow), `DF-16`.
