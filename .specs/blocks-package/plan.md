# Blocks como dependência: plano do piloto com Records e Auth

- **Status:** aprovado pelo dono em 2026-12-30; fases 0 e 1 na `main` desde 2026-12-30 (#1169). Desde 2026-12-30 o `lemind` migra por rota, na ordem de [Ondas](#ondas)
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29. O consumer se afasta do que é definido aqui, lints e testes dos blocks pegam no monorepo dele, e o agent confunde criar um componente com usar a UI que existe
- **Consumer do piloto:** `lemind`, lido na `origin/main` `d6149ea65` de 2026-12-29
- **Base:** o PR #1168, que traz o índice por tipo de registro
- **Decisão:** [ADR 0044](../adr/0044-blocks-as-a-dependency.md)

## Ondas

Ordem dada pelo dono em 2026-12-30. Substitui a ordem das fases 2 e 3.

| Onda | Rotas do `apps/admin` | Entradas novas do pacote |
| --- | --- | --- |
| 1 | inbox, tarefas ([plano](tasks.md)), documentos e agenda | `ai-agents/chat-init` e `data`, com Tasks, Documents e Calendar |
| 2 | jurídico, financeiro, contatos e contratos | `data`, com Legal, Finance e CRM; `dashboards`, com Finance; `widgets`, com CRM e Finance |
| 3 | configurações | nenhuma: o app não tem cópia de block de Settings, e as telas já usam o pattern do pacote |
| 4 | CRM, automação e login (dono, 2026-12-30) | `application/flow`; `auth` exporta também `AuthSplitLayout`, a moldura que as telas de convite e de confirmação de e-mail dividem com os blocks |

## Meta

O `lemind` usa Records e Auth de `@tc96/ui`, sem nenhum arquivo desses blocks no repositório dele. O app escreve só o wrapper: dados, textos e ações.

## Fatos medidos

Pacote de teste com 83 blocks (Records, Auth, Content Editor e Flow), gerado com o mesmo `tsdown` do `ui:build`. Tamanho em gzip, sem React, com Vite 8.2.1.

| Import | Tamanho | O que entra |
| --- | --- | --- |
| `Login6`, pelo caminho direto ou por um índice único | 48 KB | sem editor e sem fluxo |
| Diálogo de tarefa, pelo caminho direto | 378 KB | sem editor e sem fluxo |
| Diálogo de tarefa, pelo índice do tipo ou por um índice único | 378 KB | o mesmo |
| Página de processo, por qualquer dos dois | 442 KB | sem editor e sem fluxo |
| Editor 1 | 365 KB | Plate |
| Editor 4 | 469 KB | Plate e Yjs |
| Fluxo 1 | 555 KB | React Flow |

- **`sideEffects` é o que faz o descarte funcionar.** Sem o campo no `package.json`, o diálogo de tarefa por um índice único vai de 377 para 804 KB, e o login de 48 para 583 KB, com editor e fluxo junto. O build já escreve `"sideEffects": ["*.css"]`.
- **Bun 1.5.0 descarta igual:** 357 KB no diálogo de tarefa pelos três caminhos.
- **`lazy` com um arquivo por rota** dá o mesmo resultado com qualquer índice: 412 e 392 KB por rota.
- **`import()` direto de um índice único** junta as duas telas em uma parte só, de 647 KB.
- **Um grupo `vendor` amplo** leva a primeira tela de 79 para 666 KB, porque puxa o que era sob demanda. O `maxSize` corta o arquivo, mas não evita o download.
- **CSS:** todos os blocks do teste somam 1,2 KB em gzip (de 44,3 para 45,5 KB). O Tailwind lê os arquivos do pacote como texto e não descarta por import.
- **O peso está nos patterns, não nos blocks.** Sem a biblioteca de telefone, com suas bandeiras, o diálogo de tarefa cai de 378 para 257 KB, e a página de processo de 442 para 321 KB. `RecordPropertyValue` importa todos os tipos de propriedade, mesmo os que o schema não usa. Isso já vale hoje para quem usa `@tc96/ui`.

Fontes: [webpack, tree shaking](https://webpack.js.org/guides/tree-shaking/), [Rolldown, dead code elimination](https://rolldown.rs/in-depth/dead-code-elimination), [Vite, performance](https://vite.dev/guide/performance), [npm, package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [Tailwind, detecting classes](https://tailwindcss.com/docs/detecting-classes-in-source-files).

## Desenho

### Barrels

| Import | Contém |
| --- | --- |
| `@tc96/ui/web/blocks/auth` | os blocks de Auth |
| `@tc96/ui/web/blocks/records/record-dialog` | os diálogos, de todos os assuntos |
| `@tc96/ui/web/blocks/records/record-group` | os grupos |
| `@tc96/ui/web/blocks/records/record-preview` | as prévias |
| `@tc96/ui/web/blocks/records/record-properties` | as propriedades do topo da página |
| `@tc96/ui/web/blocks/records/record-single` | as páginas |

- Um barrel por tipo, e nenhum caminho por block: o tamanho é o mesmo, e cada caminho público é um nome a manter.
- Não existe `@tc96/ui/web/blocks`, e `@tc96/ui/web` não reexporta blocks. Um índice único funciona no build, mas junta telas no `import()` e carrega tudo no dev ([Vite](https://vite.dev/guide/performance) recomenda evitar).
- O barrel só reexporta, com nomes. Nenhum módulo de block executa algo ao ser importado.

### Dependências pesadas

| Caso | Regra |
| --- | --- |
| Usada pelo piloto (`@tanstack/react-form`, só no login) | `dependencies`, como as outras do pacote |
| Editor colaborativo (`yjs`, `y-protocols`, `@platejs/yjs`) e as próximas do mesmo porte | `peerDependencies` com `optional` em `peerDependenciesMeta`, e um barrel próprio. O npm não instala um peer opcional sozinho; quem usa o barrel instala |
| Já em `@tc96/ui` (`platejs`, `@xyflow/react`) | continuam instaladas; não entram no bundle de quem não usa. Virar peer opcional é outra decisão, porque quebra quem usa hoje |
| Pesada e rara dentro de um pattern (telefone) | `lazy` no pattern, com o valor em texto enquanto carrega |

Um barrel nunca mistura blocks com e sem peer opcional: no dev, o app teria de resolver um pacote que não instalou.

### O que é do app

Vai para `docs/consumers.md` como recomendação; a lib não configura o bundler de ninguém.

- Dividir por rota, com um arquivo por rota e `lazy` para o que sai da primeira tela.
- `import()` aponta para um arquivo do app ou para o barrel do tipo.
- Sem grupo `vendor` com `/node_modules/` inteiro. Se agrupar, só React e o que toda tela usa.

## Os arquivos do `lemind` que não batem com nenhuma versão

São 43 na `main` atual (eram 42 na cópia local). Comparados com todo o histórico daqui:

| Origem | Arquivos | Destino |
| --- | --- | --- |
| Versão antiga daqui, quase toda ainda em português | 22 | `labels`, `schema` e `locale` do wrapper |
| Versão antiga com uma chave de texto a menos (`record-preview`) | 6 | idem |
| Correção de lint ou de tipo do monorepo | 7 | somem: o lint não lê `node_modules` |
| Edição com motivo de produto em `chat-init-6` | 5 | props novas aqui; fora do piloto |
| `record-single-contacts-2` e `record-single-crm-1` | 3 | `notes` no lugar de `description`; conferir a tela na fase 3 |

## Fases

Cada fase termina com o que prova que ela acabou. Uma por PR.

### 0. Decidir
- [ADR 0044](../adr/0044-blocks-as-a-dependency.md): blocks publicados em `@tc96/ui`, com `BLOCK-29` (API pública) e `BLOCK-30` (dependência pesada) novas e `BLOCK-16`, `BLOCK-21` e `BLOCK-24` ajustadas.
- Pronto quando: ADR aceito.

### 1. Publicar
- Entradas de `auth` e dos cinco tipos em `scripts/ui-package.ts`; `blocks` em `bundledPackages`; linha de base dos exports.
- `scripts/test-consumer-package.ts` ganha o teste de descarte: o diálogo e o login não trazem `platejs`, `yjs` nem `@xyflow`, e cada um tem um limite de tamanho em gzip.
- O que o `lemind` importa hoje de arquivo interno de block não precisa de saída nova: o tipo `RecordSingleHeadingLabels` é o `labels` das props de cada página, e o mapa `recordGroupActionIcons` são quatro ícones que passam para o kit dele.
- O registry continua instalando os mesmos blocks durante o piloto.
- Pronto quando: `ui:build`, `public-api:check` e `test:consumer:package` passam, e a versão sai.

### 2. Auth no `lemind`
- `apps/web` passa a depender de `@tc96/ui` e importa o CSS do pacote. São 11 arquivos que importam os blocks.
- Os cinco blocks: `login-6`, `signup-6`, `forgot-password-6`, `reset-password-6` e `magic-link-6`. Textos em português por `labels`.
- `AuthSplitLayout` é uma moldura, não um block, e duas features a importam direto (`auth` e `tenancy`). O índice de `auth` a exporta, como o de `summary` exporta o `shared` dele.
- Pronto quando: `packages/ui/src/blocks/auth` sai, os testes do app passam e as cinco telas são comparadas antes e depois.

### 3. Records no `lemind`
- Por assunto, um PR cada: agenda e documentos, tarefas, contatos e CRM, financeiro, jurídico. São 68 arquivos do `apps/admin` e 2 de teste.
- O wrapper fica em `features/<c>/components`, com a API da capacidade (ADR 0044, D3). O diálogo de audiência do jurídico repete a ligação do diálogo da agenda: passa a usar o da agenda, pelo `index.ts` dela, se ele aceitar outra gravação.
- `packages/ui/src/shared/schema-record` e `record-single-pt-br` ficam no kit, porque nenhum conhece capacidade: 15 features usam o primeiro e 3 o segundo. Os textos em português do grupo de registro passam a morar neles.
- As 7 peças do kit que servem a uma capacidade só vão para a feature dela quando a tela for tocada; não travam o piloto.
- Nomes que mudam: `record-dialog-document-2` e `-3` são `record-dialog-documents-2` e `-3`. `record-group-1` saiu do catálogo.
- Pronto quando: `record-*`, `records` e `shared/record-group` saem de `packages/ui/src/blocks`.

### 4. Telefone sob demanda
- `lazy` em `RecordPropertyValue`. Independe das outras fases e serve a todo consumer.
- Pronto quando: o diálogo de tarefa fica abaixo de 270 KB, conferido no teste da fase 1.

### 5. Decidir o resto
- Medir no `lemind`: linhas removidas, exceções de lint removidas, pedidos de prop nova e quebras por versão.
- Com isso, decidir as outras categorias, e se o registry sai ou se blocks quase só schema viram documentação.

## Riscos

| Risco | O que fazer |
| --- | --- |
| Nome ou prop muda e quebra o consumer. Foram 9 versões entre 26 e 29 de dezembro | A regra da fase 0, e o `lemind` fixa a versão |
| Falta uma prop e o consumer espera uma versão nova | O wrapper troca o block por patterns do pacote enquanto isso, sem copiar o block |
| Versão do pacote sobe para todos os blocks juntos | É o objetivo; por isso a troca no `lemind` é por assunto |

## Not verified

- O build real do `lemind` com o pacote: os tamanhos são de um app mínimo.
- `apps/web` do `lemind` não tem `vite.config.ts`; como ele gera o CSS e carrega React entra na fase 2.
- Se o `lemind` já divide o código por rota: nenhuma configuração explícita foi achada.
- webpack e Next.js foram lidos na documentação, não medidos.
