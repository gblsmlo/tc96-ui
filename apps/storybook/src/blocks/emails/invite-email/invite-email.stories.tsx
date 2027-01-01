import { inviteEmail1Labels } from '@tc96/locales/pt-BR/blocks/emails/invite-email'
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
import { invite } from './fixtures/invite-email-1.ts'

/** The e-mail that invites a person to a team, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Invite',
})

/** For a person a member invited, with who invited, the access they get and one button to accept. */
export const InviteEmail1 = meta.story({
  name: 'InviteEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{inviteEmail1Labels.description(invite.role)}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {invite.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-4 text-xl font-semibold">
                {inviteEmail1Labels.title(invite.inviter, invite.workspace)}
              </Heading>
              <Text className="m-0 text-sm">
                {inviteEmail1Labels.greeting(invite.name)}
              </Text>
              <Text className="m-0 mb-6 text-sm">
                {inviteEmail1Labels.description(invite.role)}
              </Text>
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={invite.url}
              >
                {inviteEmail1Labels.submit}
              </Button>
              <Text className="m-0 mt-6 text-muted-foreground text-sm">
                {inviteEmail1Labels.expires(invite.expiresInDays)}
              </Text>
              <Hr className="my-6 border-border" />
              <Text className="m-0 text-xs text-muted-foreground">
                {inviteEmail1Labels.fallback}
              </Text>
              <Link
                className="text-xs text-foreground underline"
                href={invite.url}
              >
                {invite.url}
              </Link>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              {inviteEmail1Labels.ignore}
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
