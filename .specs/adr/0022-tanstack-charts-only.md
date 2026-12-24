# 0022. TanStack Charts é a única biblioteca de gráficos

- **Status:** Accepted (dono, na conversa de 2026-12-23)
- **Date:** 2026-12-23
- **Origin:** pedido do dono em 2026-12-23: migrar a biblioteca para o TanStack Charts e remover o Recharts, primeiro o pattern de charts, depois os consumidores

## Decision

- O pattern `charts` passa a ter todos os gráficos da biblioteca: `LineChart`, `AreaChart`, `BarChart`, `ComboChart`, `CategoryBarChart`, `DonutChart`, `ScatterChart`, `Sparkline` e `ChartLegend`, sobre o `@tanstack/charts`.
- Widgets e blocks usam esses componentes e não importam o `@tanstack/charts` direto. As cópias locais dos dashboards saem.
- O `recharts` sai do repositório.
- A curva das linhas é própria (`lib/monotone-curve.ts`), para não trazer o `d3-shape` como dependência de produção.

## Consequences

- Um só jeito de fazer gráfico, com a mesma dica, cor, teclado e texto acessível em widgets e blocks.
- Os gráficos passam a receber foco: `Tab` chega a cada um e as setas leem os valores. O `Sparkline` sem nome fica fora.
- O app que instala um dashboard com `tc96 add` não precisa mais do `recharts`. Quem já instalou continua com a cópia antiga e o `recharts` dele até atualizar.
- Specs e ADRs anteriores que citam o `recharts` continuam como histórico.
