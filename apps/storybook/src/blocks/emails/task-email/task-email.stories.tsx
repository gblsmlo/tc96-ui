import { formatDate } from '@tc96/core/helpers/date'
import {
  taskEmail1Labels,
  taskEmail2Labels,
} from '@tc96/locales/pt-BR/blocks/emails/task-email'
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from 'react-email'
import preview from '../../../../.storybook/preview'
import { withEmailFrame } from '../shared/email-frame.tsx'
import { emailTheme } from '../shared/email-theme.ts'
import { overdueItems, reminder, upcomingTasks } from './fixtures/task-email.ts'

/** The e-mails that remind a person of their tasks, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Task',
})

/** For the tasks that are due in the next days, each with its date, the nearest first. */
export const TaskEmail1 = meta.story({
  name: 'TaskEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{taskEmail1Labels.description(reminder.days)}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {reminder.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-2 text-xl font-semibold">
                {taskEmail1Labels.title}
              </Heading>
              <Text className="m-0 text-muted-foreground text-sm">
                {taskEmail1Labels.description(reminder.days)}
              </Text>
              {upcomingTasks.map((task) => (
                <Section key={task.id}>
                  <Hr className="my-4 border-border" />
                  <Row>
                    <Column className="align-top">
                      <Link
                        className="text-sm font-medium text-foreground underline"
                        href={task.url}
                      >
                        {task.title}
                      </Link>
                      <Text className="m-0 text-xs text-muted-foreground">
                        {task.project}
                      </Text>
                    </Column>
                    <Column
                      align="right"
                      className="pl-4 align-top text-sm whitespace-nowrap text-muted-foreground"
                    >
                      {formatDate(task.due, 'day', { locale: 'pt-BR' })}
                    </Column>
                  </Row>
                </Section>
              ))}
              <Hr className="mt-4 mb-6 border-border" />
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={reminder.tasksUrl}
              >
                {taskEmail1Labels.all}
              </Button>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              <Link
                className="text-muted-foreground underline"
                href={reminder.settingsUrl}
              >
                {taskEmail1Labels.settings}
              </Link>
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})

/** For the tasks and deadlines that are late, each with how many days, the longest delay first. */
export const TaskEmail2 = meta.story({
  name: 'TaskEmail2',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{taskEmail2Labels.description}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {reminder.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-2 text-xl font-semibold">
                {taskEmail2Labels.title}
              </Heading>
              <Text className="m-0 text-muted-foreground text-sm">
                {taskEmail2Labels.description}
              </Text>
              {overdueItems.map((item) => (
                <Section key={item.id}>
                  <Hr className="my-4 border-border" />
                  <Row>
                    <Column className="align-top">
                      <Link
                        className="text-sm font-medium text-foreground underline"
                        href={item.url}
                      >
                        {item.title}
                      </Link>
                      <Text className="m-0 text-xs text-muted-foreground">
                        {item.project}
                      </Text>
                    </Column>
                    <Column
                      align="right"
                      className="pl-4 align-top text-sm font-medium whitespace-nowrap text-destructive-foreground"
                    >
                      {taskEmail2Labels.daysLate(item.daysLate)}
                    </Column>
                  </Row>
                </Section>
              ))}
              <Hr className="mt-4 mb-6 border-border" />
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={reminder.tasksUrl}
              >
                {taskEmail2Labels.all}
              </Button>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              <Link
                className="text-muted-foreground underline"
                href={reminder.settingsUrl}
              >
                {taskEmail2Labels.settings}
              </Link>
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
