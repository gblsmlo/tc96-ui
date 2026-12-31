import { confirmationEmail1Labels } from '@tc96/locales/pt-BR/blocks/emails/confirmation-email'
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
import { confirmation } from './fixtures/confirmation-email-1.ts'

/** The e-mail that asks a new person to confirm their address, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Confirmation',
})

/** For the message sent after a sign up, with one button that confirms the address. */
export const ConfirmationEmail1 = meta.story({
  name: 'ConfirmationEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{confirmationEmail1Labels.description}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {confirmation.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-4 text-xl font-semibold">
                {confirmationEmail1Labels.title}
              </Heading>
              <Text className="m-0 text-sm">
                {confirmationEmail1Labels.greeting(confirmation.name)}
              </Text>
              <Text className="m-0 mb-6 text-sm">
                {confirmationEmail1Labels.description}
              </Text>
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={confirmation.url}
              >
                {confirmationEmail1Labels.submit}
              </Button>
              <Text className="m-0 mt-6 text-sm text-muted-foreground">
                {confirmationEmail1Labels.expires(confirmation.expiresInHours)}
              </Text>
              <Hr className="my-6 border-border" />
              <Text className="m-0 text-xs text-muted-foreground">
                {confirmationEmail1Labels.fallback}
              </Text>
              <Link
                className="text-xs text-foreground underline"
                href={confirmation.url}
              >
                {confirmation.url}
              </Link>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              {confirmationEmail1Labels.ignore}
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
