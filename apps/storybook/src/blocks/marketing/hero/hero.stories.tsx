import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  PlugsConnectedIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react'
import { hero2Labels } from '@tc96/locales/pt-BR/blocks/marketing/hero'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Container } from '@tc96/primitives/container'
import { Grid } from '@tc96/primitives/grid'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import { artworkBars, artworkStats, product } from './fixtures/hero-1.tsx'
import { ecosystem, integrations } from './fixtures/hero-2.ts'

/** The opening section of a landing page: what the product is, the first action and a picture of it. */
const meta = preview.meta({
  component: Container,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Marketing/Hero',
})

/** For a product that shows its own screen beside the pitch. */
export const Hero1 = meta.story({
  name: 'Hero1',
  render: () => (
    <Container
      className="py-12 lg:py-24"
      render={<section aria-labelledby="hero-1-title" />}
      size="xl"
    >
      <Grid className="items-center gap-10 lg:grid-cols-2 lg:gap-16" gap="0">
        <Stack align="start" gap="6">
          <Badge
            className="rounded-full"
            render={<a href={product.announcement.href} />}
            size="large"
            variant="outline"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-success"
            />
            {product.announcement.label}
            <ArrowUpRightIcon aria-hidden="true" />
          </Badge>
          <Text
            className="text-balance sm:text-5xl lg:text-6xl"
            id="hero-1-title"
            render={<h1 />}
            size="4xl"
            tracking="tight"
            weight="semibold"
          >
            {product.title}
            <span className="block text-muted-foreground">
              {product.titleAccent}
            </span>
          </Text>
          <Text
            className="max-w-xl text-pretty"
            foreground="muted"
            render={<p />}
            size="lg"
          >
            {product.description}
          </Text>
          <Stack gap="3" render={<ul />}>
            {product.highlights.map((highlight) => (
              <Stack
                align="center"
                direction="row"
                key={highlight.id}
                render={<li />}
              >
                {highlight.icon}
                <Text foreground="muted">{highlight.label}</Text>
              </Stack>
            ))}
          </Stack>
          <Stack direction="row" wrap>
            <Button render={<a href={product.primaryAction.href} />} size="lg">
              {product.primaryAction.label}
            </Button>
            <Button
              render={<a href={product.secondaryAction.href} />}
              size="lg"
              variant="outline"
            >
              {product.secondaryAction.label}
            </Button>
          </Stack>
        </Stack>
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-2xl border bg-muted"
        >
          <div className="bg-linear-to-br from-primary/70 via-primary/30 to-muted p-6 sm:p-10">
            <div className="grid gap-4 rounded-xl border bg-card p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="h-3 w-28 rounded-full bg-muted-foreground/40" />
                <div className="h-6 w-20 rounded-md bg-muted" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {artworkStats.map((stat) => (
                  <div className="grid gap-2 rounded-lg border p-3" key={stat}>
                    <div className="h-2 w-12 rounded-full bg-muted-foreground/30" />
                    <div className="h-4 w-16 rounded-full bg-foreground/70" />
                  </div>
                ))}
              </div>
              <div className="flex h-28 items-end gap-2 rounded-lg border p-3">
                {artworkBars.map((height) => (
                  <div
                    className={`flex-1 rounded-sm bg-primary/60 ${height}`}
                    key={height}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Grid>
    </Container>
  ),
})

/** For a product whose value is what it connects to. */
export const Hero2 = meta.story({
  name: 'Hero2',
  render: () => (
    <Container
      className="overflow-hidden py-12 lg:py-24"
      render={<section aria-labelledby="hero-2-title" />}
      size="xl"
    >
      <Grid
        className="items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16"
        gap="0"
      >
        <Stack align="start" gap="6">
          <Badge className="rounded-full" size="large" variant="outline">
            {ecosystem.eyebrow}
          </Badge>
          <Text
            className="text-balance sm:text-5xl"
            id="hero-2-title"
            render={<h1 />}
            size="4xl"
            tracking="tight"
            weight="semibold"
          >
            {ecosystem.title}
          </Text>
          <Text
            className="text-pretty"
            foreground="muted"
            render={<p />}
            size="lg"
          >
            {ecosystem.description}
          </Text>
          <Stack direction="row" wrap>
            <Button
              render={<a href={ecosystem.primaryAction.href} />}
              size="lg"
            >
              <PlugsConnectedIcon aria-hidden="true" />
              {ecosystem.primaryAction.label}
            </Button>
            <Button
              render={<a href={ecosystem.secondaryAction.href} />}
              size="lg"
              variant="outline"
            >
              <SquaresFourIcon aria-hidden="true" />
              {ecosystem.secondaryAction.label}
            </Button>
          </Stack>
          <Separator />
          <Stack
            className="gap-x-5 gap-y-2"
            direction="row"
            gap="0"
            render={<ul />}
            wrap
          >
            {ecosystem.features.map((feature) => (
              <Stack
                align="center"
                className="gap-1.5"
                direction="row"
                gap="0"
                key={feature}
                render={<li />}
              >
                <CheckCircleIcon
                  aria-hidden="true"
                  className="size-4 text-success-foreground"
                />
                <Text size="sm">{feature}</Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
        <div className="relative h-80 mask-[radial-gradient(closest-side,black_70%,transparent)] sm:h-112">
          <div className="absolute top-1/2 left-1/2 size-144 -translate-x-1/2 -translate-y-1/2 scale-60 rotate-x-55 -rotate-z-45 transform-3d bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[calc(100%/6)_calc(100%/6)] sm:scale-100">
            <ul
              aria-label={hero2Labels.integrations}
              className="absolute inset-0 grid grid-cols-6 grid-rows-6 transform-3d"
            >
              {integrations.map((integration) => (
                <li
                  className={`m-2 flex translate-z-6 items-center justify-center rounded-2xl border bg-card shadow-lg ${integration.cell}`}
                  key={integration.name}
                >
                  <img
                    alt={integration.name}
                    className="size-10"
                    src={integration.logoUrl}
                  />
                </li>
              ))}
            </ul>
            <p className="absolute inset-x-0 bottom-0 flex h-1/6 items-center whitespace-nowrap ps-4 text-3xl text-muted-foreground">
              {ecosystem.caption}
            </p>
          </div>
        </div>
      </Grid>
    </Container>
  ),
})
