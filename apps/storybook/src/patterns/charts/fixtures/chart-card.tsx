import { ChartLegend, type ChartLegendItem } from '@tc96/patterns'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import type { ReactNode } from 'react'

export interface ChartCardProps {
  children: ReactNode
  description: string
  legend?: readonly ChartLegendItem[]
  title: string
}

export const ChartCard = ({
  children,
  description,
  legend,
  title,
}: Readonly<ChartCardProps>) => (
  <Card className="mx-auto w-full max-w-xl" density="medium">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardPanel className="grid gap-4">
      {children}
      {legend ? (
        <ChartLegend className="justify-center" items={legend} />
      ) : null}
    </CardPanel>
  </Card>
)
