import { Link, type LinkProps } from '@tanstack/react-router'
import {
  Button,
  Card,
  CardAction,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/ui/web'
import { type ReactNode, useId } from 'react'

interface SectionProps {
  children: ReactNode
  link?: { label: string } & Pick<LinkProps, 'search' | 'to'>
  title: string
}

export function Section({ children, link, title }: Readonly<SectionProps>) {
  const titleId = useId()

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader className="grid-rows-1 items-center">
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          {title}
        </CardTitle>
        {link ? (
          <CardAction className="row-span-1 self-center">
            <Button
              render={
                <Link search={link.search} to={link.to}>
                  {link.label}
                </Link>
              }
              size="sm"
              variant="ghost"
            />
          </CardAction>
        ) : null}
      </CardHeader>
      <CardPanel>{children}</CardPanel>
    </Card>
  )
}

export const linkClassName =
  'rounded-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring'
