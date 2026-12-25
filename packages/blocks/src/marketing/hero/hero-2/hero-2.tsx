import { CheckCircleIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { Separator } from '@tc96/primitives/separator'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { HeroActions } from '../shared/hero-actions'
import { defaultHero2Labels } from './labels'
import type { Hero2Props } from './types'

const tileCells = [
  'col-start-2 row-start-2',
  'col-start-4 row-start-1',
  'col-start-3 row-start-3',
  'col-start-5 row-start-2',
  'col-start-1 row-start-4',
  'col-start-4 row-start-4',
  'col-start-6 row-start-3',
  'col-start-2 row-start-5',
] as const

const gridLines =
  'bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[calc(100%/6)_calc(100%/6)]'

/** Opening section of a landing page that pitches what the product connects to: an eyebrow pill, the page `h1`, a description, the calls to action and a row of checked guarantees on one side, and the integrations as tiles lifted over an isometric grid on the other, with an optional caption laid on the grid. Composes `Badge`, `Button` and `Separator`. It keeps no state and never fetches: every text, link and logo come from props. */
export function Hero2({
  actions,
  caption,
  className,
  description,
  eyebrow,
  features = [],
  integrations = [],
  labels: labelsProp,
  onAction,
  renderLink = renderAnchor,
  title,
}: Readonly<Hero2Props>) {
  const labels = { ...defaultHero2Labels, ...labelsProp }
  const titleId = useId()
  const tiles = integrations.slice(0, tileCells.length)

  return (
    <section
      aria-labelledby={titleId}
      className={cn('overflow-hidden bg-background text-foreground', className)}
      data-slot="hero-2"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div className="flex min-w-0 flex-col items-start gap-6">
          {eyebrow ? (
            <Badge className="rounded-full" size="large" variant="outline">
              {eyebrow}
            </Badge>
          ) : null}
          <h1
            className="text-balance font-semibold text-4xl tracking-tight sm:text-5xl"
            id={titleId}
          >
            {title}
          </h1>
          {description ? (
            <p className="text-pretty text-lg text-muted-foreground">
              {description}
            </p>
          ) : null}
          <HeroActions
            actions={actions}
            onAction={onAction}
            renderLink={renderLink}
          />
          {features.length > 0 ? (
            <>
              <Separator />
              <ul className="flex list-none flex-wrap gap-x-5 gap-y-2 text-sm">
                {features.map((feature) => (
                  <li
                    className="flex items-center gap-1.5"
                    data-feature={feature.id}
                    key={feature.id}
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      className="size-4 text-success-foreground"
                    />
                    {feature.label}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
        {tiles.length > 0 || caption ? (
          <div
            className="relative h-80 mask-[radial-gradient(closest-side,black_70%,transparent)] sm:h-112"
            data-slot="hero-2-scene"
          >
            <div
              className={cn(
                'absolute top-1/2 left-1/2 size-144 -translate-x-1/2 -translate-y-1/2 scale-60 rotate-x-55 sm:scale-100 -rotate-z-45 transform-3d',
                gridLines,
              )}
            >
              {tiles.length > 0 ? (
                <ul
                  aria-label={labels.integrations}
                  className="absolute inset-0 grid list-none grid-cols-6 grid-rows-6 transform-3d"
                >
                  {tiles.map((integration, index) => (
                    <li
                      className={cn(
                        'm-2 flex translate-z-6 items-center justify-center rounded-2xl border bg-card shadow-lg [&_img]:size-10 [&_svg]:size-10',
                        tileCells[index],
                      )}
                      data-integration={integration.id}
                      key={integration.id}
                    >
                      {integration.logo}
                      <span className="sr-only">{integration.name}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {caption ? (
                <p className="absolute inset-x-0 bottom-0 flex h-1/6 items-center whitespace-nowrap ps-4 text-3xl text-muted-foreground">
                  {caption}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
