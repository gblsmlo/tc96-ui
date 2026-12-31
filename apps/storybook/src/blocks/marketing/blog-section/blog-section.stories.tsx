import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { blogSection1Labels } from '@tc96/locales/pt-BR/blocks/marketing/blog-section'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Card, CardFooter, CardPanel } from '@tc96/primitives/card'
import { Container } from '@tc96/primitives/container'
import { Grid } from '@tc96/primitives/grid'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import { blog, posts } from './fixtures/blog-section-1.ts'
import { journal, stories } from './fixtures/blog-section-2.ts'

/** The latest posts of a blog on a landing page, each one a link to its page. */
const meta = preview.meta({
  component: Container,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Marketing/Blog Section',
})

/** For posts that a reader picks by the summary, the author and the date. */
export const BlogSection1 = meta.story({
  name: 'BlogSection1',
  render: () => (
    <Container
      className="py-12"
      render={<section aria-labelledby="blog-section-1-title" />}
      size="xl"
    >
      <Stack gap="8">
        <Stack render={<header />}>
          <Text foreground="muted" render={<p />} size="sm">
            {blog.eyebrow}
          </Text>
          <Text
            className="text-balance"
            id="blog-section-1-title"
            render={<h2 />}
            size="3xl"
            tracking="tight"
            weight="semibold"
          >
            {blog.title}
          </Text>
          <Text className="text-pretty" foreground="muted" render={<p />}>
            {blog.description}
          </Text>
        </Stack>
        <Grid
          className="gap-5 md:grid-cols-2 lg:grid-cols-3"
          gap="0"
          render={<ul />}
        >
          {posts.map((post) => (
            <li key={post.id}>
              <Card
                aria-labelledby={`${post.id}-title`}
                className="h-full overflow-hidden"
                density="medium"
                render={<article />}
              >
                <img
                  alt=""
                  className="aspect-16/10 w-full object-cover"
                  loading="lazy"
                  src={post.cover}
                />
                <CardPanel>
                  <Stack>
                    <Text foreground="muted" render={<p />} size="xs">
                      {[
                        formatDate(post.publishedOn, 'date', {
                          locale: 'pt-BR',
                        }),
                        blogSection1Labels.readingTime(post.readingMinutes),
                      ].join(' · ')}
                    </Text>
                    <Text
                      id={`${post.id}-title`}
                      render={<h3 />}
                      weight="semibold"
                    >
                      {post.title}
                    </Text>
                    <Text
                      className="text-pretty"
                      foreground="muted"
                      render={<p />}
                      size="sm"
                    >
                      {post.excerpt}
                    </Text>
                  </Stack>
                </CardPanel>
                <CardFooter className="justify-between gap-3">
                  <Stack
                    align="center"
                    className="min-w-0 gap-2.5"
                    direction="row"
                    gap="0"
                  >
                    <Avatar>
                      <AvatarFallback>{post.author.initials}</AvatarFallback>
                    </Avatar>
                    <Stack className="min-w-0" gap="0">
                      <Text size="sm" truncate weight="medium">
                        {post.author.name}
                      </Text>
                      <Text foreground="muted" size="xs" truncate>
                        {post.author.role}
                      </Text>
                    </Stack>
                  </Stack>
                  <Button
                    aria-label={blogSection1Labels.readPost(post.title)}
                    render={<a href={post.href} />}
                    size="sm"
                    variant="ghost"
                  >
                    {blogSection1Labels.read}
                    <ArrowUpRightIcon aria-hidden="true" />
                  </Button>
                </CardFooter>
              </Card>
            </li>
          ))}
        </Grid>
      </Stack>
    </Container>
  ),
})

/** For cover stories that a reader picks by the image and the theme. */
export const BlogSection2 = meta.story({
  name: 'BlogSection2',
  render: () => (
    <Container
      className="py-12"
      render={<section aria-labelledby="blog-section-2-title" />}
      size="xl"
    >
      <Stack gap="8">
        <Grid
          className="items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16"
          gap="4"
          render={<header />}
        >
          <Stack gap="4">
            <Text
              className="uppercase"
              render={<p />}
              size="xs"
              tracking="widest"
              weight="semibold"
            >
              {journal.eyebrow}
            </Text>
            <Text
              className="max-w-md text-balance sm:text-5xl"
              id="blog-section-2-title"
              render={<h2 />}
              size="4xl"
              tracking="tight"
              weight="semibold"
            >
              {journal.title}
            </Text>
          </Stack>
          <Text className="text-pretty" render={<p />} size="lg">
            {journal.description}
          </Text>
        </Grid>
        <Grid
          className="gap-5 md:grid-cols-2 lg:grid-cols-3"
          gap="0"
          render={<ul />}
        >
          {stories.map((story) => (
            <li key={story.id}>
              <Stack
                className="group relative isolate aspect-square overflow-hidden rounded-2xl border p-5 text-white outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                gap="0"
                justify="between"
                render={<a href={story.href} />}
              >
                <img
                  alt=""
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-slow ease-out group-hover:scale-105 motion-reduce:transition-none"
                  loading="lazy"
                  src={story.cover}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/20 to-black/30"
                />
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
                <Stack className="gap-1.5" gap="0" render={<span />}>
                  <Text
                    className="text-white/80 uppercase"
                    foreground="inherit"
                    size="xs"
                    tracking="widest"
                  >
                    {story.kicker}
                  </Text>
                  <Text
                    className="text-balance"
                    foreground="inherit"
                    size="xl"
                    weight="semibold"
                  >
                    {story.title}
                  </Text>
                </Stack>
              </Stack>
            </li>
          ))}
        </Grid>
      </Stack>
    </Container>
  ),
})
