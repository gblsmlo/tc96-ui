import { Card, CardHeader, CardPanel, CardTitle } from '@tc96/ui/web'
import { type ReactNode, useId } from 'react'

export function Block({
  children,
  title,
}: Readonly<{ children: ReactNode; title: string }>) {
  const titleId = useId()

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardPanel className="grid gap-4">{children}</CardPanel>
    </Card>
  )
}
