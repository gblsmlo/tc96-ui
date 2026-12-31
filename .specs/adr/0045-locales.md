# 0045. Os textos da biblioteca ficam em locales, e o app escolhe o idioma por um provider

- **Status:** Accepted (dono, na conversa de 2026-12-30: "sim, provider, pode iniciar a fase 0. Inicie todas as fases até o final")
- **Date:** 2026-12-30
- **Origin:** pedido do dono em 2026-12-30: locales com 100% de cobertura, absorvendo o vocabulário
- **Plan:** [`.specs/locales/plan.md`](../locales/plan.md)

## Context

| Força | Fonte |
| --- | --- |
| O português de todos os blocks existe só no Storybook: 286 arquivos | `apps/storybook/src/**/*texts*` |
| O `lemind` reescreve os textos da biblioteca à mão: 18 arquivos, 1.775 linhas | `origin/main` `5ec84d48f` |
| `Collection` e `Activity` levam os dois idiomas e escolhem pela tag `locale` | `resolve-collection-texts.ts`, `activity-schema.ts` |
| Dez nomes acessíveis de primitives não têm prop própria no pattern que os usa, como o "Close" de um diálogo | `packages/primitives/src/components` |
| A tradução de schema usa o texto em inglês como chave, e some sem erro quando ele muda | `apps/storybook/src/config/translate.ts` |
| Em todo schema e definição publicados, cada item de lista tem `id` ou `value` | varredura das entradas publicadas, 2026-12-30 |

## Decision

| Ponto | Decisão |
| --- | --- |
| D1. Quem escolhe | O app. `LocaleProvider` na raiz recebe um objeto `Locale`; a biblioteca não detecta idioma nem carrega um sozinha |
| D2. Precedência | prop, depois provider, depois inglês. Cada chave é resolvida sozinha |
| D3. O que entra no provider | a tag, o vocabulário, os textos de primitives e patterns, e o locale do calendário |
| D4. Blocks | Os textos são importados por entrada, `@tc96/ui/locales/<idioma>/blocks/<entrada>`, e passados em `labels`, `schema` ou `definition`. Não entram no provider: a tela usa poucos |
| D5. A tag `locale` | Só formata data, número e dinheiro. Sem a prop, vem do provider; sem ele, `en-US`. Ela não escolhe palavras |
| D6. Schema e definição | `withTexts(source, texts)` aplica uma árvore de textos pelas chaves e pelo `id` ou `value` do item, nunca pelo texto em inglês |
| D7. Onde ficam os textos | Um lugar só: `packages/locales`, uma pasta por idioma, inglês incluído. Ele importa só tipos das camadas; `core`, primitives e patterns leem dele o inglês padrão, e nenhuma camada importa uma tradução. O inglês de um block fica no block, que o CLI copia para o app |
| D8. Cobertura | Um texto novo sem tradução quebra o tipo, nos patterns, ou o teste de cobertura, nos blocks |
| D9. Idiomas | inglês e pt-BR |
| D10. Biblioteca de i18n | nenhuma |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Só props | O app repassa `labels` em cada tela (69 arquivos no `lemind`), e o texto de um primitive dentro de um pattern fica sem caminho |
| `i18next`, `react-intl` ou Lingui | Dependência em todo consumidor para entregar objetos que o TypeScript já confere. O app pode usar uma delas para o produto e passar o `Locale` na troca de idioma |
| Blocks no provider | Cerca de 49 KB em gzip na primeira carga, para uma tela que usa poucos |
| A biblioteca escolher pela tag | Leva todos os idiomas a todo app |
| Manter o vocabulário com os dois idiomas | O mesmo: 1,7 KB em gzip a mais, e cresce a cada idioma |
| Inglês ao lado do componente e em `core/src/locales`, traduções em `packages/locales` | Primeira versão desta decisão, trocada pelo dono em 2026-12-30: o mesmo assunto em dois lugares |

## Consequences

- **Gains:** o app escreve só as palavras do produto; um idioma novo é uma pasta; trocar de idioma é trocar um objeto.
- **Costs:** `Spinner` e `Pagination` passam a ser componentes de cliente, porque leem o contexto; quem passava `locale="pt-BR"` a `Collection` precisa do provider.
- **Breaking:** `ptBRVocabularyLabels` e `ptBRPropertyLabels` mudam de entrada, sem apelido ([ADR 0044](0044-blocks-as-a-dependency.md), D5).
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Todo texto de pattern e primitive existe em cada idioma | type | `bun run typecheck`: `Locale` não tem chave opcional |
| Todo texto de schema, definição e `labels` de block existe em cada idioma, e não sobra chave | unit | teste de cobertura em `packages/locales` |
| Nenhum pacote além de `locales` declara um conjunto de textos, fora os blocks | unit | `packages/locales/src/locales.test.ts` |
| Nenhuma camada importa uma tradução de `packages/locales` | static | `import/no-restricted-paths` em `bunfig.toml` |

## Reopen when

- um idioma precisar de mais formas de plural que `one` e `other`;
- tradutores externos precisarem de arquivos JSON: alguns textos são funções.
