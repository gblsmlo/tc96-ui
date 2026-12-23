import { MetricWidget, type MetricWidgetProps } from '@tc96/patterns'
import { Grid } from '@tc96/primitives/grid'

const locale = 'pt-BR'

const stats: MetricWidgetProps[] = [
  {
    change: 0.124,
    format: { currency: 'BRL', locale },
    id: 'revenue',
    label: 'Receita do mês',
    value: 128450.9,
  },
  {
    change: 0.082,
    format: { locale, style: 'decimal' },
    id: 'leads',
    label: 'Novos leads',
    value: 1284,
  },
  {
    change: -0.013,
    format: { locale, maximumFractionDigits: 1, style: 'percent' },
    id: 'conversion',
    label: 'Taxa de conversão',
    value: 0.241,
  },
  {
    change: 0,
    format: { locale, style: 'decimal' },
    id: 'tickets',
    label: 'Tickets abertos',
    value: 37,
  },
]

export const PeopleStats = () => (
  <Grid
    className="list-none *:min-w-0 xl:grid-cols-4"
    columns={2}
    gap="4"
    render={<ul aria-label="Indicadores" />}
  >
    {stats.map((stat) => (
      <li key={stat.id}>
        <MetricWidget
          {...stat}
          changeFormat={{ locale, maximumFractionDigits: 1, style: 'percent' }}
          className="h-full"
          size="sm"
        />
      </li>
    ))}
  </Grid>
)
