import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarBlankIcon,
  CheckCircleIcon,
  CheckSquareIcon,
  FileTextIcon,
  PencilSimpleIcon,
  PlugsConnectedIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { authCommonLabels } from '@tc96/locales/pt-BR/blocks/auth/shared/auth'
import {
  hero2Labels,
  hero3Labels,
  hero4Labels,
  hero5Labels,
} from '@tc96/locales/pt-BR/blocks/marketing/hero'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import {
  CalendarView,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  type ComposerValue,
  EventChip,
  EventChipTime,
  EventChipTitle,
  getComposerText,
  KanbanCard,
  KanbanCardControl,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanView,
  List,
  Navbar,
  NavbarBrand,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarStart,
  PersonProperty,
  RichTextEditor,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Container } from '@tc96/primitives/container'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Frame, FrameHeader, FramePanel } from '@tc96/primitives/frame'
import { Grid } from '@tc96/primitives/grid'
import { useIsMobile } from '@tc96/primitives/hooks/use-media-query'
import { Input } from '@tc96/primitives/input'
import {
  propertyIcons,
  statusAppearance,
  statusColor,
} from '@tc96/primitives/lib/vocabulary'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { providers } from '../../auth/fixtures/auth.tsx'
import { artworkBars, artworkStats, product } from './fixtures/hero-1.tsx'
import { ecosystem, integrations } from './fixtures/hero-2.ts'
import {
  documentTaskIds,
  launch,
  launchDocument,
  launchEvents,
  launchNow,
  launchPeople,
  type LaunchTask,
  launchStatuses,
  launchTasks,
  launchTimeZone,
} from './fixtures/hero-3.ts'
import { booking, freeHours } from './fixtures/hero-4.ts'
import { examples, request } from './fixtures/hero-5.ts'
import { site, siteLinks } from './fixtures/site.tsx'

const DueIcon = propertyIcons.due

const google = providers[0]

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

function LaunchTaskCard({ task }: Readonly<{ task: LaunchTask }>) {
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
            options={launchPeople}
            readOnly
            value={task.assignee}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

/** For a product with several modules: the visitor changes the module and sees its screen. Signing in and signing up are links of the header. */
export const Hero3 = meta.story({
  name: 'Hero3',
  parameters: { docs: { source: { inlineLimit: 800 } } },
  render: function Render() {
    const isMobile = useIsMobile()
    return (
      <>
        <Navbar>
          <NavbarStart>
            <NavbarBrand href={site.href} logo={site.logo} name={site.name} />
          </NavbarStart>
          <NavbarCenter align="start">
            <NavbarLinks items={siteLinks} />
          </NavbarCenter>
          <NavbarEnd>
            <Button
              className="max-sm:hidden"
              render={<a href={site.loginHref} />}
              size="sm"
              variant="ghost"
            >
              {hero3Labels.login}
            </Button>
            <Button
              render={<a href={site.signupHref} />}
              size="sm"
              variant="outline"
            >
              {hero3Labels.signup}
            </Button>
            <NavbarLinksMenu
              items={[
                ...siteLinks,
                { href: site.loginHref, label: hero3Labels.login },
              ]}
            />
          </NavbarEnd>
        </Navbar>
        <main>
          <Container
            className="px-4 py-10 lg:py-14"
            padded={false}
            render={<section aria-labelledby="hero-3-title" />}
            size="xl"
          >
            <Stack className="gap-10" gap="0">
              <Grid
                className="items-end gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10"
                gap="0"
              >
                <Text
                  className="text-balance sm:text-6xl lg:text-7xl"
                  id="hero-3-title"
                  leading="none"
                  render={<h1 />}
                  size="4xl"
                  tracking="tight"
                  weight="semibold"
                >
                  {launch.title}
                </Text>
                <Stack align="start" gap="4">
                  <Text
                    className="text-pretty"
                    foreground="muted"
                    render={<p />}
                    size="lg"
                  >
                    {launch.description}
                  </Text>
                  <Button render={<a href={launch.action.href} />} size="xl">
                    {launch.action.label}
                  </Button>
                </Stack>
              </Grid>
              <Tabs className="min-w-0 gap-4" defaultValue="tasks">
                <TabsList aria-label={hero3Labels.modules} size="lg">
                  <TabsTab value="tasks">
                    <CheckSquareIcon
                      aria-hidden="true"
                      className="max-sm:hidden"
                    />
                    {hero3Labels.tasks}
                  </TabsTab>
                  <TabsTab value="documents">
                    <FileTextIcon
                      aria-hidden="true"
                      className="max-sm:hidden"
                    />
                    {hero3Labels.documents}
                  </TabsTab>
                  <TabsTab value="calendar">
                    <CalendarBlankIcon
                      aria-hidden="true"
                      className="max-sm:hidden"
                    />
                    {hero3Labels.calendar}
                  </TabsTab>
                </TabsList>
                <Frame className="h-148 min-w-0">
                  <FrameHeader>
                    <Text render={<h2 />} size="sm" weight="semibold">
                      {launch.project}
                    </Text>
                  </FrameHeader>
                  <FramePanel className="min-h-0 flex-1 overflow-hidden">
                    <TabsPanel className="h-full" value="tasks">
                      <KanbanView
                        columns={launchStatuses.map((status) => {
                          const { icon: StatusIcon } = statusAppearance[status]
                          const cards = launchTasks.filter(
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
                        renderRecord={(task) => <LaunchTaskCard task={task} />}
                      />
                    </TabsPanel>
                    <TabsPanel
                      className="h-full overflow-y-auto"
                      value="documents"
                    >
                      <Grid
                        className="gap-8 lg:grid-cols-[minmax(0,40rem)_minmax(0,22rem)] lg:justify-between lg:px-6 lg:py-4"
                        gap="0"
                      >
                        <RichTextEditor
                          aria-label={hero3Labels.documents}
                          defaultValue={launchDocument}
                          readOnly
                        />
                        <Stack gap="3">
                          <Text render={<h3 />} size="sm" weight="medium">
                            {hero3Labels.documentTasks}
                          </Text>
                          {launchTasks
                            .filter(({ id }) => documentTaskIds.includes(id))
                            .map((task) => (
                              <LaunchTaskCard key={task.id} task={task} />
                            ))}
                        </Stack>
                      </Grid>
                    </TabsPanel>
                    <TabsPanel className="h-full" value="calendar">
                      <CalendarView
                        anchor={launchNow}
                        collection={{
                          getKey: (event) => event.id,
                          getLabel: (event) => event.title,
                          groupings: [],
                          records: launchEvents,
                        }}
                        getRecordSchedule={(event) => ({
                          end: new Date(event.end),
                          isAllDay: false,
                          start: new Date(event.start),
                        })}
                        mode={isMobile ? 'day' : 'week'}
                        now={launchNow}
                        renderRecord={(event) => (
                          <EventChip display="block" tone={event.tone}>
                            <EventChipTime dateTime={event.start}>
                              {formatDate(new Date(event.start), 'time', {
                                locale: 'pt-BR',
                                timeZone: launchTimeZone,
                              })}
                            </EventChipTime>
                            <EventChipTitle>{event.title}</EventChipTitle>
                          </EventChip>
                        )}
                        timeZone={launchTimeZone}
                        weekStartsOn={1}
                      />
                    </TabsPanel>
                  </FramePanel>
                </Frame>
              </Tabs>
            </Stack>
          </Container>
        </main>
      </>
    )
  },
})

/** For a product that starts with an account: one e-mail field for who is new and who is back, so the header repeats neither action. */
export const Hero4 = meta.story({
  name: 'Hero4',
  render: () => (
    <>
      <Navbar>
        <NavbarStart>
          <NavbarBrand href={site.href} logo={site.logo} name={site.name} />
        </NavbarStart>
        <NavbarCenter>
          <NavbarLinks items={siteLinks} />
        </NavbarCenter>
        <NavbarEnd>
          <NavbarLinksMenu items={siteLinks} />
        </NavbarEnd>
      </Navbar>
      <main>
        <section
          aria-labelledby="hero-4-title"
          className="dark overflow-hidden bg-background text-foreground"
        >
          <Container className="px-4 pt-12 lg:pt-16" padded={false} size="xl">
            <Stack className="gap-10 lg:gap-14" gap="0">
              <Text
                className="sm:text-8xl xl:text-9xl"
                id="hero-4-title"
                leading="none"
                render={<h1 />}
                size="5xl"
                tracking="tight"
                weight="semibold"
              >
                {booking.title}
                <br />
                {booking.titleEnd}
              </Text>
              <Grid className="items-start gap-6 lg:grid-cols-2" gap="0">
                <Text
                  className="max-w-md text-pretty"
                  foreground="muted"
                  render={<p />}
                  size="xl"
                >
                  {booking.description}
                </Text>
                <Stack gap="3">
                  <Form>
                    <Field name="email">
                      <FieldLabel>{hero4Labels.email}</FieldLabel>
                      <Stack className="w-full max-sm:flex-col" direction="row">
                        <Input
                          autoComplete="email"
                          placeholder={hero4Labels.emailPlaceholder}
                          required
                          size="lg"
                          type="email"
                        />
                        <Button size="lg" type="submit">
                          {hero4Labels.submit}
                        </Button>
                      </Stack>
                      <FieldError />
                    </Field>
                  </Form>
                  <Button size="lg" variant="outline">
                    {google.icon}
                    {authCommonLabels.providerContinue(google.label)}
                  </Button>
                  <Text foreground="muted" render={<p />} size="sm">
                    {hero4Labels.termsLead}{' '}
                    <a className="underline" href={site.termsHref}>
                      {hero4Labels.terms}
                    </a>{' '}
                    {hero4Labels.termsAnd}{' '}
                    <a className="underline" href={site.privacyHref}>
                      {hero4Labels.privacy}
                    </a>
                    .
                  </Text>
                </Stack>
              </Grid>
              <Grid
                aria-hidden="true"
                className="h-60 mask-[linear-gradient(black_55%,transparent)] grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-6"
                gap="0"
              >
                {freeHours.map(({ chosen, day, hours }) => (
                  <Stack
                    className="max-lg:nth-[-n+2]:hidden max-lg:nth-[n+6]:hidden"
                    key={day}
                  >
                    <Text foreground="muted" size="sm" weight="medium">
                      {day}
                    </Text>
                    {hours.map((hour) => (
                      <div
                        className={`rounded-lg px-3.5 py-3 ${
                          hour === chosen
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                        key={hour}
                      >
                        <Text
                          className="tabular-nums"
                          foreground="inherit"
                          render={<p />}
                          weight="medium"
                        >
                          {hour}
                        </Text>
                      </div>
                    ))}
                  </Stack>
                ))}
              </Grid>
            </Stack>
          </Container>
        </section>
      </main>
    </>
  ),
})

const focusOnMount = (heading: HTMLHeadingElement | null) => heading?.focus()

function RequestForm({
  draft,
  onDraftChange,
  onSend,
}: Readonly<{
  draft: ComposerValue
  onDraftChange: (draft: ComposerValue) => void
  onSend: () => void
}>) {
  return (
    <Stack className="gap-10 lg:gap-12" gap="0">
      <Text
        className="max-w-4xl text-balance sm:text-7xl lg:text-8xl"
        id="hero-5-title"
        leading="none"
        render={<h1 />}
        size="5xl"
        tracking="tight"
        weight="semibold"
      >
        {request.title}
      </Text>
      <Grid
        className="items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12"
        gap="0"
      >
        <Stack gap="3">
          <Composer
            className="[--composer-min-rows:4] [--composer-padding:--spacing(3)]"
            onSubmit={onSend}
            onValueChange={onDraftChange}
            submitOnEnter="desktop"
            value={draft}
          >
            <ComposerInput
              aria-labelledby="hero-5-title"
              placeholder={request.placeholder}
              render={<Text render={<textarea />} size="lg" />}
            />
            <ComposerActions>
              <ComposerActionGroup align="end">
                <ComposerSubmit
                  render={
                    <Button size="lg">
                      {hero5Labels.submit}
                      <ArrowRightIcon aria-hidden="true" />
                    </Button>
                  }
                />
              </ComposerActionGroup>
            </ComposerActions>
          </Composer>
        </Stack>
        <Stack gap="3">
          <Text
            className="text-pretty"
            foreground="muted"
            render={<p />}
            size="lg"
          >
            {request.description}
          </Text>
          <Text className="text-pretty" render={<p />} size="lg">
            {request.promise}
          </Text>
        </Stack>
      </Grid>
      <Stack gap="3">
        <Text foreground="muted" render={<h2 />} size="sm" weight="medium">
          {hero5Labels.suggestions}
        </Text>
        <Grid className="gap-3 md:grid-cols-3" gap="0" render={<ul />}>
          {examples.map(({ icon: ExampleIcon, id, label, prompt }) => (
            <li key={id}>
              <List
                className="h-full"
                description={prompt}
                icon={<ExampleIcon aria-hidden="true" />}
                render={
                  <button
                    onClick={() =>
                      onDraftChange([{ text: prompt, type: 'text' }])
                    }
                    type="button"
                  />
                }
                title={label}
              />
            </li>
          ))}
        </Grid>
      </Stack>
    </Stack>
  )
}

function PlannedProject({
  onChange,
  project,
  prompt,
}: Readonly<{
  onChange: () => void
  project: (typeof examples)[number]['project']
  prompt: string
}>) {
  return (
    <Grid
      className="items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12"
      gap="0"
    >
      <Stack className="min-w-0" gap="6">
        <Stack align="start">
          <Stack
            align="baseline"
            className="gap-x-3"
            direction="row"
            gap="0"
            wrap
          >
            <Text foreground="muted" render={<p />}>
              {prompt}
            </Text>
            <Button onClick={onChange} size="sm" variant="link">
              <PencilSimpleIcon aria-hidden="true" />
              {hero5Labels.changeRequest}
            </Button>
          </Stack>
          <Text
            className="text-balance outline-none sm:text-5xl lg:text-6xl"
            id="hero-5-title"
            leading="tight"
            ref={focusOnMount}
            render={<h1 />}
            size="3xl"
            tabIndex={-1}
            tracking="tight"
            weight="semibold"
          >
            {project.title}
          </Text>
        </Stack>
        <Card>
          <ul className="divide-y">
            {project.tasks.map(({ assignee, dueAt, id, title }) => (
              <li key={id}>
                <List
                  actions={
                    <Text
                      className="tabular-nums"
                      foreground="muted"
                      render={<time dateTime={dueAt} />}
                      size="sm"
                    >
                      {formatDate(new Date(dueAt), 'day', {
                        locale: 'pt-BR',
                        timeZone: 'America/Sao_Paulo',
                      })}
                    </Text>
                  }
                  description={assignee.name}
                  media={
                    <Avatar>
                      <AvatarImage alt="" src={assignee.imageUrl} />
                      <AvatarFallback>{assignee.name[0]}</AvatarFallback>
                    </Avatar>
                  }
                  title={title}
                  variant="plain"
                />
              </li>
            ))}
          </ul>
        </Card>
      </Stack>
      <Card>
        <CardHeader>
          <CardTitle render={<h2 />}>{hero5Labels.saveTitle}</CardTitle>
          <CardDescription>{hero5Labels.saveDescription}</CardDescription>
        </CardHeader>
        <CardPanel>
          <Stack gap="4">
            <Button size="lg" variant="outline">
              {google.icon}
              {authCommonLabels.providerContinue(google.label)}
            </Button>
            <Stack align="center" aria-hidden="true" direction="row" gap="3">
              <Separator className="flex-1" />
              <Text foreground="muted" size="xs">
                {hero5Labels.providersSeparator}
              </Text>
              <Separator className="flex-1" />
            </Stack>
            <Form>
              <Field name="email">
                <FieldLabel>{hero5Labels.email}</FieldLabel>
                <Input
                  autoComplete="email"
                  placeholder={hero5Labels.emailPlaceholder}
                  required
                  size="lg"
                  type="email"
                />
                <FieldError />
              </Field>
              <Button size="lg" type="submit">
                {hero5Labels.submitEmail}
              </Button>
            </Form>
            <Text foreground="muted" render={<p />} size="sm">
              {hero5Labels.termsLead}{' '}
              <a className="underline" href={site.termsHref}>
                {hero5Labels.terms}
              </a>{' '}
              {hero5Labels.termsAnd}{' '}
              <a className="underline" href={site.privacyHref}>
                {hero5Labels.privacy}
              </a>
              .
            </Text>
          </Stack>
        </CardPanel>
      </Card>
    </Grid>
  )
}

/** For a product people try first: the request comes before the account, and signing in only saves the project it made. */
export const Hero5 = meta.story({
  name: 'Hero5',
  parameters: { docs: { source: { inlineLimit: 600 } } },
  render: function Render() {
    const [draft, setDraft] = useState<ComposerValue>([])
    const [sent, setSent] = useState(false)
    const prompt = getComposerText(draft)
    const example =
      examples.find((item) => item.prompt === prompt) ?? examples[0]
    return (
      <>
        <Navbar>
          <NavbarStart>
            <NavbarBrand href={site.href} logo={site.logo} name={site.name} />
          </NavbarStart>
          <NavbarCenter align="start">
            <NavbarLinks items={siteLinks} />
          </NavbarCenter>
          <NavbarEnd>
            <Button
              className="max-sm:hidden"
              render={<a href={site.loginHref} />}
              size="sm"
              variant="ghost"
            >
              {hero5Labels.login}
            </Button>
            <Button
              render={<a href={site.signupHref} />}
              size="sm"
              variant="outline"
            >
              {hero5Labels.signup}
            </Button>
            <NavbarLinksMenu
              items={[
                ...siteLinks,
                { href: site.loginHref, label: hero5Labels.login },
              ]}
            />
          </NavbarEnd>
        </Navbar>
        <main>
          <Container
            className="px-4 py-10 lg:py-18"
            padded={false}
            render={<section aria-labelledby="hero-5-title" />}
            size="xl"
          >
            {sent ? (
              <PlannedProject
                onChange={() => setSent(false)}
                project={example.project}
                prompt={prompt}
              />
            ) : (
              <RequestForm
                draft={draft}
                onDraftChange={setDraft}
                onSend={() => setSent(true)}
              />
            )}
          </Container>
        </main>
      </>
    )
  },
})
