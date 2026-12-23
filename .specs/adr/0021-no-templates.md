# 0021. O tc96-ui deixa de ter templates

- **Status:** Accepted (dono, na conversa de 2026-12-23)
- **Date:** 2026-12-23
- **Origin:** pedido do dono em 2026-12-23: os templates saem até as próximas versões, e o financeiro vira base de um app real
- **Supersedes:** [ADR 0020](0020-templates-hold-pages.md)

## Decision

- Os apps `saas-crm`, `lawtech-office`, `fintech-finance` e `fintech-household` saem do repositório, com o workflow, os checks e os scripts deles.
- O `@tc96/cli` deixa de aceitar `tc96 add templates/...`. É uma quebra de contrato do CLI.
- A biblioteca vai até blocks. Telas, rotas, moldura e dados são do app consumidor; `AppShell`, `SingleShell` e `PageFrame` continuam como patterns.

## Consequences

- O CI deixa de compilar e testar quatro apps.
- Os blocks deixam de ser exercitados juntos em um app que navega: a prova fica nas stories e nos testes de consumidor.
- Specs, ADRs e registros de `docs/runs/` anteriores continuam como histórico e citam arquivos que não existem mais. O código está no git, até o commit `38e0880b`.
