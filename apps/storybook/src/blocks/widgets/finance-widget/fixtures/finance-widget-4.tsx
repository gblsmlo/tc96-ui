import type { FinanceWidget4Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-4'
import { financeWidget10Args } from './finance-widget-10.tsx'

const dayChanges: Record<string, string> = {
  btc: '24h: +R$ 500,00',
  eth: '24h: -R$ 56,10',
}

export const financeWidget4Args = {
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  locale: 'pt-BR',
  children: (
    <ul aria-label="Líderes de mercado" className="divide-y divide-border/40">
      {financeWidget10Args.assets.map((asset) => (
        <li
          className="flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0"
          key={asset.id}
        >
          {asset.icon}
          <div className="grid min-w-0 flex-1 gap-0.5">
            <span className="truncate text-muted-foreground text-sm">
              {asset.name}
            </span>
            <span className="truncate font-semibold text-sm tabular-nums">
              {asset.value}
            </span>
          </div>
          <span className="shrink-0 self-end text-muted-foreground text-sm tabular-nums">
            {dayChanges[asset.id]}
          </span>
        </li>
      ))}
    </ul>
  ),
  endLabel: '31 mai.',
  segments: [
    {
      change: 0.0044,
      color: '#f7931a',
      id: 'btc',
      label: 'Bitcoin',
      value: 66,
    },
    {
      change: 0.0056,
      color: '#7b91f0',
      id: 'eth',
      label: 'Ethereum',
      value: 20,
    },
    {
      change: 0.0102,
      color: 'var(--muted-foreground)',
      id: 'other',
      label: 'Outros',
      value: 14,
    },
  ],
  startLabel: '1 mai.',
  title: 'Líderes de mercado',
} satisfies FinanceWidget4Props
