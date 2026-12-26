# 0034. `@tc96/ui` e `@tc96/cli` têm uma versão só e saem juntos

- **Status:** Accepted (dono, na conversa de 2026-12-26: "o pacote ou projeto é o tc96-ui o cli é um subproduto do produto ui")
- **Date:** 2026-12-26
- **Origin:** pergunta do dono em 2026-12-26 sobre a release sair como 0.35.0 no CLI e 0.5.0 no pacote
- **Amends:** [ADR 0016](0016-multiplatform-package.md), em D13 (versão só do `@tc96/ui`, publicada por `publish-ui.yml`) e D15 (o block declara `@tc96/ui` sem versão)

## Context

| Força | Fonte |
| --- | --- |
| O CLI estava em 0.34.0, um número fixo no build; o `@tc96/ui`, em 0.4.0, por changesets | `packages/registry/src/build-registry.ts:374` e `packages/ui/package.json` no commit `63286c498` |
| O block instalado importa de `@tc96/ui/web`, e o build do registry só confere os nomes contra o `@tc96/ui` do mesmo commit | ADR 0016, D15 |
| Sem versão no item, o CLI mantinha o `@tc96/ui` que o consumidor já tinha, mesmo anterior ao block | `missingDependencies` em `packages/registry/src/dependencies.ts` |
| As tags `vX.Y.Z` são do CLI, e `v0.4.0` já existe | `git tag` |

## Decision

**Axis that decided it:** ownership. O produto é o tc96-ui; o CLI entrega uma parte dele.

- A versão está só em `packages/ui/package.json`. O build do CLI a lê, e um teste do registry confere que as duas são iguais.
- O changesets decide o próximo número. Uma mudança de block, de tema ou do CLI também leva um changeset de `@tc96/ui`.
- O block declara `@tc96/ui` na versão do CLI que o instala.
- O `publish.yml` publica `@tc96/ui`, depois `@tc96/cli`, e cria a tag `vX.Y.Z` por último. Uma nova execução publica só o que falta. O `publish-ui.yml` sai.
- A primeira versão comum é a 0.35.0. O pacote passa de 0.4.0 para 0.34.0 no repositório, sem publicação, para o changesets chegar a ela.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter as duas versões | O número não diz qual CLI combina com qual pacote |
| Seguir a numeração do pacote (0.5.0) | O CLI voltaria de 0.34.0 para 0.5.0, abaixo do que já foi publicado |
| Grupo `fixed` do changesets | Exige um `package.json` do CLI no workspace; o dele é gerado pelo build |

## Consequences

- **Gains:** um número, um changelog e uma release para o produto; o block recebe o `@tc96/ui` com que foi construído.
- **Costs:** uma mudança só no CLI publica também uma versão do `@tc96/ui` sem mudança; o pacote pula de 0.4.0 para 0.35.0; o `@tc96/ui` no npm precisa aceitar publicação pelo `publish.yml`.
