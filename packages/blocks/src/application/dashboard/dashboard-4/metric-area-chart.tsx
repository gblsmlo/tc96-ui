import { useId } from 'react'
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'

export interface MetricAreaChartProps {
  /** Stroke and gradient color. */
  color: string
  /** The series, in order; nothing is drawn below two points. */
  points: readonly number[]
}

/** Decorative area chart of one metric, hidden from assistive technology because the card already shows the value. */
export function MetricAreaChart({
  color,
  points,
}: Readonly<MetricAreaChartProps>) {
  const gradientId = `metric-area-${useId().replace(/[^\w-]/g, '')}`
  if (points.length < 2) return null

  return (
    <div aria-hidden="true" className="h-12 w-full">
      <ResponsiveContainer
        height="100%"
        initialDimension={{ height: 48, width: 160 }}
        width="100%"
      >
        <AreaChart
          accessibilityLayer={false}
          data={points.map((value, index) => ({ index, value }))}
          margin={{ bottom: 0, left: 0, right: 0, top: 2 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Area
            dataKey="value"
            fill={`url(#${gradientId})`}
            isAnimationActive={false}
            stroke={color}
            strokeWidth={1.5}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
