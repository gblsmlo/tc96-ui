import { formatDate } from '@tc96/core/helpers/date'
import {
  passwordEmail1Labels,
  passwordEmail2Labels,
} from '@tc96/locales/pt-BR/blocks/emails/password-email'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from 'react-email'
import preview from '../../../../.storybook/preview'
import { withEmailFrame } from '../shared/email-frame.tsx'
import { emailTheme } from '../shared/email-theme.ts'
import { account } from './fixtures/password-email.ts'

/** The e-mails about the password of an account, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Password',
})

/** For the notice sent after the password changed, with the way out for someone who did not change it. */
export const PasswordEmail1 = meta.story({
  name: 'PasswordEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{passwordEmail1Labels.notYou}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {account.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-4 text-xl font-semibold">
                {passwordEmail1Labels.title}
              </Heading>
              <Text className="m-0 text-sm">
                {passwordEmail1Labels.greeting(account.name)}
              </Text>
              <Text className="m-0 mb-4 text-sm">
                {passwordEmail1Labels.changedAt(
                  formatDate(account.changedAt, 'dateTimeLong', {
                    locale: 'pt-BR',
                    timeZone: account.timeZone,
                  }),
                )}
              </Text>
              <Text className="m-0 mb-6 text-sm">
                {passwordEmail1Labels.notYou}
              </Text>
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={account.resetUrl}
              >
                {passwordEmail1Labels.submit}
              </Button>
              <Hr className="my-6 border-border" />
              <Text className="m-0 text-xs text-muted-foreground">
                {passwordEmail1Labels.fallback}
              </Text>
              <Link
                className="text-xs text-foreground underline"
                href={account.resetUrl}
              >
                {account.resetUrl}
              </Link>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})

/** For someone who asked for a new password, with a link that expires. */
export const PasswordEmail2 = meta.story({
  name: 'PasswordEmail2',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{passwordEmail2Labels.description}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {account.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-4 text-xl font-semibold">
                {passwordEmail2Labels.title}
              </Heading>
              <Text className="m-0 text-sm">
                {passwordEmail2Labels.greeting(account.name)}
              </Text>
              <Text className="m-0 mb-6 text-sm">
                {passwordEmail2Labels.description}
              </Text>
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={account.resetUrl}
              >
                {passwordEmail2Labels.submit}
              </Button>
              <Text className="m-0 mt-6 text-muted-foreground text-sm">
                {passwordEmail2Labels.expires(account.expiresInMinutes)}
              </Text>
              <Hr className="my-6 border-border" />
              <Text className="m-0 text-xs text-muted-foreground">
                {passwordEmail2Labels.fallback}
              </Text>
              <Link
                className="text-xs text-foreground underline"
                href={account.resetUrl}
              >
                {account.resetUrl}
              </Link>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              {passwordEmail2Labels.ignore}
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
