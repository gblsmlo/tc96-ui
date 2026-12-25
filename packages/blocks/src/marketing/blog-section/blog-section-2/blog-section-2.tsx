import { Badge } from '@tc96/primitives/badge'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { cn } from '@tc96/utils'
import { cloneElement, type ReactElement, type ReactNode, useId } from 'react'
import { blogSectionLoadState } from '../shared/blog-section-load-state'
import { BlogSection2Skeleton } from './blog-section-2-skeleton'
import { defaultBlogSection2Labels } from './labels'
import type { BlogSection2Props, BlogSection2Story } from './types'

const cardClassName =
  'group relative isolate flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border p-5 text-white outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

function StoryCard({
  renderLink,
  story,
}: Readonly<{
  renderLink: NonNullable<BlogSection2Props['renderLink']>
  story: BlogSection2Story
}>) {
  const content: ReactNode = (
    <>
      <img
        alt={story.cover.alt ?? ''}
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-slow ease-out group-hover:scale-105 motion-reduce:transition-none"
        loading="lazy"
        src={story.cover.src}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/20 to-black/30"
      />
      {story.category ? (
        <Badge
          className="self-start rounded-full"
          size="large"
          variant="outline"
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-foreground"
          />
          {story.category}
        </Badge>
      ) : (
        <span />
      )}
      <span className="grid gap-1.5">
        {story.kicker ? (
          <span className="text-white/80 text-xs uppercase tracking-widest">
            {story.kicker}
          </span>
        ) : null}
        <span className="text-balance font-semibold text-xl">
          {story.title}
        </span>
      </span>
    </>
  )

  return story.href ? (
    cloneElement(
      renderLink(story.href) as ReactElement<{ className: string }>,
      { className: cardClassName },
      content,
    )
  ) : (
    <div className={cardClassName}>{content}</div>
  )
}

/** Blog section of cover stories: a small uppercase eyebrow and a large `h2` title with the description beside it, over a row of square cards filled by a cover image, three per row from `lg`, each with a topic pill at the top and a kicker and the title over a dark gradient at the bottom; the whole card is the link and the cover zooms on hover. Composes `Badge` and `StateSurface`. While `pending` it shows its skeleton, then the error surface, then the empty surface. It never fetches, filters or pages: the app passes the stories in display order. */
export function BlogSection2({
  className,
  description,
  error,
  eyebrow,
  labels: labelsProp,
  onRetry,
  pending,
  renderLink = renderAnchor,
  stories,
  title,
}: Readonly<BlogSection2Props>) {
  const labels = { ...defaultBlogSection2Labels, ...labelsProp }
  const titleId = useId()
  const loadState = blogSectionLoadState({
    empty: stories.length === 0,
    error,
    labels,
    onRetry,
    pending,
    skeleton: <BlogSection2Skeleton label={labels.loading} />,
  })

  return (
    <section
      aria-labelledby={titleId}
      className={cn('bg-background text-foreground', className)}
      data-slot="blog-section-2"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6">
        <header className="grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16">
          <div className="grid gap-4">
            {eyebrow ? (
              <p className="font-semibold text-xs uppercase tracking-widest">
                {eyebrow}
              </p>
            ) : null}
            <h2
              className="max-w-md text-balance font-semibold text-4xl tracking-tight sm:text-5xl"
              id={titleId}
            >
              {title}
            </h2>
          </div>
          {description ? (
            <p className="text-pretty text-lg">{description}</p>
          ) : null}
        </header>
        {loadState ?? (
          <ul className="grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <li className="min-w-0" data-story={story.id} key={story.id}>
                <StoryCard renderLink={renderLink} story={story} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
