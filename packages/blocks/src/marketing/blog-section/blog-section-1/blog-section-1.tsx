import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Card, CardFooter, CardPanel } from '@tc96/primitives/card'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { blogSectionLoadState } from '../shared/blog-section-load-state'
import { BlogSection1Skeleton } from './blog-section-1-skeleton'
import { defaultBlogSection1Labels } from './labels'
import type {
  BlogSection1Labels,
  BlogSection1Post,
  BlogSection1Props,
} from './types'

interface PostCardProps {
  labels: BlogSection1Labels
  locale?: string
  post: BlogSection1Post
  renderLink: NonNullable<BlogSection1Props['renderLink']>
  timeZone?: string
}

function PostCard({
  labels,
  locale: localeProp,
  post,
  renderLink,
  timeZone,
}: Readonly<PostCardProps>) {
  const locale = useLocaleTag(localeProp)
  const titleId = useId()
  const published = parseDayOrInstant(post.publishedAt)
  const meta = [
    published ? formatDate(published, 'date', { locale, timeZone }) : undefined,
    post.readingMinutes === undefined
      ? undefined
      : labels.readingTime(post.readingMinutes),
  ].filter((text) => text !== undefined)

  return (
    <Card
      aria-labelledby={titleId}
      className="h-full overflow-hidden"
      data-post={post.id}
      density="medium"
      render={<article />}
    >
      {post.cover ? (
        <img
          alt={post.cover.alt ?? ''}
          className="aspect-16/10 w-full object-cover"
          loading="lazy"
          src={post.cover.src}
        />
      ) : null}
      <CardPanel className="grid content-start gap-2">
        {meta.length > 0 ? (
          <p className="text-muted-foreground text-xs">{meta.join(' · ')}</p>
        ) : null}
        <h3 className="font-semibold" id={titleId}>
          {post.title}
        </h3>
        {post.excerpt ? (
          <p className="text-pretty text-muted-foreground text-sm">
            {post.excerpt}
          </p>
        ) : null}
      </CardPanel>
      {post.author || post.href ? (
        <CardFooter className="justify-between gap-3">
          {post.author ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar>
                <AvatarImage alt="" src={post.author.avatarUrl} />
                <AvatarFallback>{getInitials(post.author.name)}</AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 text-sm">
                <span className="truncate font-medium">{post.author.name}</span>
                {post.author.role ? (
                  <span className="truncate text-muted-foreground text-xs">
                    {post.author.role}
                  </span>
                ) : null}
              </div>
            </div>
          ) : (
            <span />
          )}
          {post.href ? (
            <Button
              aria-label={labels.readPost(post.title)}
              render={renderLink(post.href)}
              size="sm"
              variant="ghost"
            >
              {labels.read}
              <ArrowUpRightIcon aria-hidden="true" />
            </Button>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  )
}

/** Blog index section: an eyebrow, an `h2` title and a description over a grid of post cards, three per row from `lg`, each with a cover, the publication date and reading time, the title, an excerpt, the author and a read link. Composes `Card`, `Avatar`, `Button` and `StateSurface`. While `pending` it shows its skeleton, then the error surface, then the empty surface. It never fetches, filters or pages: the app passes the posts in display order. */
export function BlogSection1({
  className,
  description,
  error,
  eyebrow,
  labels: labelsProp,
  locale: localeProp,
  onRetry,
  pending,
  posts,
  renderLink = renderAnchor,
  timeZone,
  title,
}: Readonly<BlogSection1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultBlogSection1Labels, ...labelsProp }
  const titleId = useId()
  const loadState = blogSectionLoadState({
    empty: posts.length === 0,
    error,
    labels,
    onRetry,
    pending,
    skeleton: <BlogSection1Skeleton label={labels.loading} />,
  })

  return (
    <section
      aria-labelledby={titleId}
      className={cn('bg-background text-foreground', className)}
      data-slot="blog-section-1"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6">
        <header className="grid gap-2">
          {eyebrow ? (
            <p className="text-muted-foreground text-sm">{eyebrow}</p>
          ) : null}
          <h2
            className="text-balance font-semibold text-3xl tracking-tight"
            id={titleId}
          >
            {title}
          </h2>
          {description ? (
            <p className="text-pretty text-muted-foreground">{description}</p>
          ) : null}
        </header>
        {loadState ?? (
          <ul className="grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li className="min-w-0" key={post.id}>
                <PostCard
                  labels={labels}
                  locale={locale}
                  post={post}
                  renderLink={renderLink}
                  timeZone={timeZone}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
