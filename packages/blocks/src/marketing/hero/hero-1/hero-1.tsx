import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { HeroActions } from '../shared/hero-actions'
import type { Hero1Props } from './types'

/** Opening section of a landing page that pitches the product beside a picture of it: an announcement pill, the page `h1` with a muted second line, a description, a list of short facts and the calls to action on one side, and the product art in a rounded frame on the other; below `lg` the art goes under the copy. Composes `Badge` and `Button`. It keeps no state and never fetches: every text, link and the art come from props. */
export function Hero1({
  actions,
  announcement,
  className,
  description,
  highlights = [],
  media,
  onAction,
  renderLink = renderAnchor,
  title,
  titleAccent,
}: Readonly<Hero1Props>) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={cn('bg-background text-foreground', className)}
      data-slot="hero-1"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex min-w-0 flex-col items-start gap-6">
          {announcement ? (
            <Badge
              className="rounded-full"
              render={
                announcement.href ? renderLink(announcement.href) : undefined
              }
              size="large"
              variant="outline"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-success"
              />
              {announcement.label}
              {announcement.href ? (
                <ArrowUpRightIcon aria-hidden="true" />
              ) : null}
            </Badge>
          ) : null}
          <h1
            className="text-balance font-semibold text-4xl tracking-tight sm:text-5xl lg:text-6xl"
            id={titleId}
          >
            {title}
            {titleAccent ? (
              <span className="block text-muted-foreground">{titleAccent}</span>
            ) : null}
          </h1>
          {description ? (
            <p className="max-w-xl text-pretty text-lg text-muted-foreground">
              {description}
            </p>
          ) : null}
          {highlights.length > 0 ? (
            <ul className="grid list-none gap-3">
              {highlights.map((highlight) => (
                <li
                  className="flex items-center gap-2 text-muted-foreground"
                  data-highlight={highlight.id}
                  key={highlight.id}
                >
                  {highlight.icon}
                  {highlight.label}
                </li>
              ))}
            </ul>
          ) : null}
          <HeroActions
            actions={actions}
            onAction={onAction}
            renderLink={renderLink}
          />
        </div>
        {media ? (
          <div
            className="min-w-0 overflow-hidden rounded-2xl border bg-muted"
            data-slot="hero-1-media"
          >
            {media}
          </div>
        ) : null}
      </div>
    </section>
  )
}
