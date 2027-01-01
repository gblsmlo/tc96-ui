import { formatDate } from '@tc96/core/helpers/date'
import { notificationEmail1Labels } from '@tc96/locales/pt-BR/blocks/emails/notification-email'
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
import { digest, notifications } from './fixtures/notification-email-1.ts'

/** The e-mail that gathers the notifications of a person, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Notification',
})

/** For the summary of the day: each notification with its project and time, the newest first. */
export const NotificationEmail1 = meta.story({
  name: 'NotificationEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{notificationEmail1Labels.description}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {digest.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-2 text-xl font-semibold">
                {notificationEmail1Labels.title}
              </Heading>
              <Text className="m-0 text-muted-foreground text-sm">
                {notificationEmail1Labels.description}
              </Text>
              {notifications.map((notification) => (
                <Section key={notification.id}>
                  <Hr className="my-4 border-border" />
                  <Row>
                    <Column className="align-top">
                      <Link
                        className="text-sm font-medium text-foreground underline"
                        href={notification.url}
                      >
                        {notification.title}
                      </Link>
                      <Text className="m-0 text-xs text-muted-foreground">
                        {notification.project}
                      </Text>
                    </Column>
                    <Column
                      align="right"
                      className="pl-4 align-top text-sm whitespace-nowrap text-muted-foreground"
                    >
                      {formatDate(notification.at, 'time', {
                        locale: 'pt-BR',
                        timeZone: digest.timeZone,
                      })}
                    </Column>
                  </Row>
                </Section>
              ))}
              <Hr className="mt-4 mb-6 border-border" />
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={digest.allUrl}
              >
                {notificationEmail1Labels.all}
              </Button>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              <Link
                className="text-muted-foreground underline"
                href={digest.settingsUrl}
              >
                {notificationEmail1Labels.settings}
              </Link>
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
