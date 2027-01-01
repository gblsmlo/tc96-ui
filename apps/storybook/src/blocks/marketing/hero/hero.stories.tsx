import { CheckCircleIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  hero2Labels,
  heroNavbarLabels,
} from '@tc96/locales/pt-BR/blocks/marketing/hero'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import {
  KanbanCard,
  KanbanCardControl,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanView,
  Navbar,
  NavbarBrand,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarStart,
  PersonProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Container } from '@tc96/primitives/container'
import { Frame, FrameHeader, FramePanel } from '@tc96/primitives/frame'
import { Grid } from '@tc96/primitives/grid'
import {
  propertyIcons,
  statusAppearance,
  statusColor,
} from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import type { PointerEvent } from 'react'
import preview from '../../../../.storybook/preview'
import { product } from './fixtures/hero-1.tsx'
import { ecosystem, integrations } from './fixtures/hero-2.ts'
import { interfaceKit } from './fixtures/hero-3.ts'
import {
  board,
  boardPeople,
  boardStatuses,
  type BoardTask,
  boardTasks,
} from './fixtures/hero-4.ts'
import { site, siteLinks } from './fixtures/site.tsx'

/** The opening section of a landing page: what the product is, the first action and a picture of it. */
const meta = preview.meta({
  component: Container,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Marketing/Hero',
})

function SiteNavbar() {
  return (
    <Container padded={false} size="xl">
      <Navbar>
        <NavbarStart>
          <NavbarBrand href={site.href} logo={site.logo} name={site.name} />
        </NavbarStart>
        <NavbarCenter>
          <NavbarLinks items={siteLinks} />
        </NavbarCenter>
        <NavbarEnd>
          <Button
            className="max-md:hidden"
            render={<a href={site.loginHref} />}
            size="sm"
            variant="ghost"
          >
            {heroNavbarLabels.login}
          </Button>
          <Button
            render={<a href={site.signupHref} />}
            size="sm"
            variant="outline"
          >
            {heroNavbarLabels.signup}
          </Button>
          <NavbarLinksMenu
            items={[
              ...siteLinks,
              { href: site.loginHref, label: heroNavbarLabels.login },
            ]}
          />
        </NavbarEnd>
      </Navbar>
    </Container>
  )
}

function IntegrationsPlane({
  caption,
  className,
}: Readonly<{ caption?: string; className: string }>) {
  return (
    <div
      className={`absolute top-1/2 size-144 -translate-x-1/2 -translate-y-1/2 rotate-x-55 -rotate-z-45 transform-3d bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[calc(100%/6)_calc(100%/6)] ${className}`}
    >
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
      {caption ? (
        <p className="absolute inset-x-0 bottom-0 flex h-1/6 items-center whitespace-nowrap ps-4 text-3xl text-muted-foreground">
          {caption}
        </p>
      ) : null}
    </div>
  )
}

/** For a product whose picture runs off the edge of the page beside the pitch. */
export const Hero1 = meta.story({
  name: 'Hero1',
  render: () => (
    <>
      <SiteNavbar />
      <main>
        <section aria-labelledby="hero-1-title" className="overflow-hidden">
          <Container className="px-4 py-12 lg:py-24" padded={false} size="xl">
            <Grid
              className="items-center gap-10 lg:grid-cols-2 lg:gap-16"
              gap="0"
            >
              <Stack align="start" gap="6">
                <Text
                  className="text-balance sm:text-5xl"
                  id="hero-1-title"
                  render={<h1 />}
                  size="3xl"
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
                  <Button
                    render={<a href={product.primaryAction.href} />}
                    size="lg"
                  >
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
              <div className="relative -mx-4 h-88 sm:h-120 lg:-my-24 lg:ms-0 lg:-me-[50vw] lg:h-160 lg:mask-[linear-gradient(to_right,transparent,black_8rem)]">
                <IntegrationsPlane className="left-3/5 scale-70 sm:scale-100 lg:left-88 xl:left-112 xl:scale-130" />
              </div>
            </Grid>
          </Container>
        </section>
      </main>
    </>
  ),
})

/** For a product whose value is what it connects to. */
export const Hero2 = meta.story({
  name: 'Hero2',
  render: () => (
    <>
      <SiteNavbar />
      <main>
        <Container
          className="overflow-hidden px-4 py-12 lg:py-24"
          padded={false}
          render={<section aria-labelledby="hero-2-title" />}
          size="xl"
        >
          <Grid
            className="items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,35rem)_minmax(0,1fr)] lg:gap-16"
            gap="0"
          >
            <Stack align="start" gap="6">
              <Text
                className="text-balance sm:text-5xl lg:text-4xl xl:text-5xl"
                id="hero-2-title"
                render={<h1 />}
                size="3xl"
                tracking="tight"
                weight="semibold"
              >
                {ecosystem.title}
                <span className="block text-muted-foreground">
                  {ecosystem.titleAccent}
                </span>
              </Text>
              <Text
                className="text-pretty"
                foreground="muted"
                render={<p />}
                size="lg"
              >
                {ecosystem.description}
              </Text>
              <Stack gap="3" render={<ul />}>
                {ecosystem.features.map((feature) => (
                  <Stack
                    align="center"
                    direction="row"
                    key={feature}
                    render={<li />}
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    <Text foreground="muted">{feature}</Text>
                  </Stack>
                ))}
              </Stack>
              <Stack direction="row" wrap>
                <Button
                  render={<a href={ecosystem.primaryAction.href} />}
                  size="lg"
                >
                  {ecosystem.primaryAction.label}
                </Button>
                <Button
                  render={<a href={ecosystem.secondaryAction.href} />}
                  size="lg"
                  variant="outline"
                >
                  {ecosystem.secondaryAction.label}
                </Button>
              </Stack>
            </Stack>
            <div className="relative h-80 mask-[radial-gradient(closest-side,black_88%,transparent)] sm:h-112">
              <IntegrationsPlane
                caption={ecosystem.caption}
                className="left-1/2 scale-42 sm:scale-90 lg:scale-60 xl:scale-75"
              />
            </div>
          </Grid>
        </Container>
      </main>
    </>
  ),
})

const dots =
  'absolute inset-y-0 mask-[radial-gradient(circle,black_1px,transparent_1.5px)] mask-size-[0.875rem_0.875rem] mask-center'

const followPointer = ({
  clientX,
  clientY,
  currentTarget,
}: PointerEvent<HTMLElement>) => {
  const { left, top } = currentTarget.getBoundingClientRect()
  currentTarget.style.setProperty('--pointer-x', `${clientX - left}px`)
  currentTarget.style.setProperty('--pointer-y', `${clientY - top}px`)
}

/** For a product with one message: nothing sits beside it, and the dots behind it light up under the pointer. */
export const Hero3 = meta.story({
  name: 'Hero3',
  render: () => (
    <div className="flex min-h-svh flex-col">
      <SiteNavbar />
      <main className="grid flex-1">
        <section
          aria-labelledby="hero-3-title"
          className="group/hero relative isolate grid items-center overflow-hidden"
          onPointerMove={followPointer}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 mask-[radial-gradient(ellipse,--alpha(black/20%)_45%,black_75%)] sm:mask-[radial-gradient(ellipse,--alpha(black/25%)_25%,black_60%,transparent)]"
          >
            <div
              className={`${dots} left-1/2 w-[max(100%,120rem)] -translate-x-1/2 bg-primary/8`}
            />
            <div
              className={`${dots} left-1/2 w-[max(100%,120rem)] -translate-x-1/2 animate-skeleton bg-[linear-gradient(115deg,transparent_25%,--alpha(var(--primary)/14%)_50%,transparent_75%)] bg-size-[50%_100%] [animation-direction:reverse] [animation-duration:16s] motion-reduce:animate-none`}
            />
            <div className={`${dots} inset-x-0 motion-reduce:hidden`}>
              <div className="-ms-56 -mt-56 size-112 bg-[radial-gradient(closest-side,--alpha(var(--primary)/60%),transparent)] opacity-0 transition-[translate,opacity] duration-slow ease-out [translate:var(--pointer-x,50vw)_var(--pointer-y,20rem)] group-hover/hero:opacity-100" />
            </div>
          </div>
          <Container className="px-4 py-24" padded={false} size="xl">
            <Stack align="center" gap="6">
              <Text
                align="center"
                className="text-balance sm:text-5xl"
                id="hero-3-title"
                render={<h1 />}
                size="3xl"
                tracking="tight"
                weight="semibold"
              >
                {interfaceKit.title}
                <span className="block text-muted-foreground">
                  {interfaceKit.titleAccent}
                </span>
              </Text>
              <Text
                align="center"
                className="max-w-xl text-pretty"
                foreground="muted"
                render={<p />}
                size="lg"
              >
                {interfaceKit.description}
              </Text>
              <Stack direction="row" justify="center" wrap>
                <Button
                  render={<a href={interfaceKit.primaryAction.href} />}
                  size="lg"
                >
                  {interfaceKit.primaryAction.label}
                </Button>
                <Button
                  render={<a href={interfaceKit.secondaryAction.href} />}
                  size="lg"
                  variant="outline"
                >
                  {interfaceKit.secondaryAction.label}
                </Button>
              </Stack>
            </Stack>
          </Container>
        </section>
      </main>
    </div>
  ),
})

const DueIcon = propertyIcons.due

function BoardTaskCard({ task }: Readonly<{ task: BoardTask }>) {
  return (
    <KanbanCard>
      <KanbanCardHeader>
        <KanbanCardTitle>{task.title}</KanbanCardTitle>
      </KanbanCardHeader>
      <KanbanCardFooter>
        <DueIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        <Text
          foreground="muted"
          render={<time dateTime={task.dueAt} />}
          size="xs"
        >
          {formatDate(new Date(task.dueAt), 'day', {
            locale: 'pt-BR',
            timeZone: 'America/Sao_Paulo',
          })}
        </Text>
        <KanbanCardControl className="ms-auto">
          <PersonProperty
            avatarSize="sm"
            display="avatar"
            options={boardPeople}
            readOnly
            value={task.assignee}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

/** For a product that convinces by its own screen: the message on top, the screen in full width below. */
export const Hero4 = meta.story({
  name: 'Hero4',
  parameters: { docs: { source: { inlineLimit: 800 } } },
  render: () => (
    <>
      <SiteNavbar />
      <main>
        <Container
          className="px-4 pt-12 lg:pt-20"
          padded={false}
          render={<section aria-labelledby="hero-4-title" />}
          size="xl"
        >
          <Stack className="gap-10 lg:gap-16" gap="0">
            <Stack align="center" gap="6">
              <Text
                align="center"
                className="text-balance sm:text-5xl"
                id="hero-4-title"
                render={<h1 />}
                size="3xl"
                tracking="tight"
                weight="semibold"
              >
                {board.title}
                <span className="block text-muted-foreground">
                  {board.titleAccent}
                </span>
              </Text>
              <Text
                align="center"
                className="max-w-xl text-pretty"
                foreground="muted"
                render={<p />}
                size="lg"
              >
                {board.description}
              </Text>
              <Stack direction="row" justify="center" wrap>
                <Button
                  render={<a href={board.primaryAction.href} />}
                  size="lg"
                >
                  {board.primaryAction.label}
                </Button>
                <Button
                  render={<a href={board.secondaryAction.href} />}
                  size="lg"
                  variant="outline"
                >
                  {board.secondaryAction.label}
                </Button>
              </Stack>
            </Stack>
            <div className="min-w-0 mask-b-from-60%" inert>
              <Frame className="h-128">
                <FrameHeader>
                  <Text size="sm" weight="semibold">
                    {board.project}
                  </Text>
                </FrameHeader>
                <FramePanel className="min-h-0 flex-1 overflow-hidden">
                  <KanbanView
                    columns={boardStatuses.map((status) => {
                      const { icon: StatusIcon } = statusAppearance[status]
                      const cards = boardTasks.filter(
                        (task) => task.status === status,
                      )
                      return {
                        cards,
                        count: cards.length,
                        icon: (
                          <StatusIcon
                            color={statusColor(status)}
                            weight="fill"
                          />
                        ),
                        id: status,
                        title: vocabulary.status[status],
                      }
                    })}
                    getKey={(task) => task.id}
                    renderRecord={(task) => <BoardTaskCard task={task} />}
                  />
                </FramePanel>
              </Frame>
            </div>
          </Stack>
        </Container>
      </main>
    </>
  ),
})
