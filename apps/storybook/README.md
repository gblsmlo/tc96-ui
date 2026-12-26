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

## Mocks das collections

Os blocks de dados usam uma API simulada com MSW; os patterns não têm dados
simulados. Cada block tem um recurso em `src/blocks/data/<grupo>/fixtures/<grupo>-api.ts`,
e `src/blocks/data/shared` guarda o que é igual em todos: a consulta, as ações, a
configuração da collection e a tela.

| O que | Onde fica | Chave |
| --- | --- | --- |
| Mudança ainda não salva | `localStorage` | `tc96:collection:<key da definição>` |
| Preferência, visualizações salvas e registros | IndexedDB `tc96-mock-api` | caminho do endpoint |

- A story de um block usa `storedStory(recurso)` e não tem `play`: o comportamento é
  testado nas stories de `Patterns`.
- Para voltar aos dados iniciais, limpe os dados do site no navegador. Mudar o
  dado inicial no código também recomeça a tabela.
