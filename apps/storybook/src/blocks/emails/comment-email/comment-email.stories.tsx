import { formatDate } from '@tc96/core/helpers/date'
import { commentEmail1Labels } from '@tc96/locales/pt-BR/blocks/emails/comment-email'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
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
import { comment } from './fixtures/comment-email-1.ts'

/** The e-mail about a comment, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Comment',
})

/** For a person someone mentioned in a comment, with the comment and one button to answer it. */
export const CommentEmail1 = meta.story({
  name: 'CommentEmail1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{comment.text}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {comment.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-4 text-xl font-semibold">
                {commentEmail1Labels.title(comment.author, comment.record)}
              </Heading>
              <Section className="mb-6 rounded-lg bg-muted p-4">
                <Text className="m-0 text-sm">
                  <strong>{comment.mention}</strong> {comment.text}
                </Text>
                <Text className="m-0 mt-2 text-xs text-muted-foreground">
                  {formatDate(comment.at, 'dayTime', {
                    locale: 'pt-BR',
                    timeZone: comment.timeZone,
                  })}
                </Text>
              </Section>
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={comment.url}
              >
                {commentEmail1Labels.submit}
              </Button>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              <Link
                className="text-muted-foreground underline"
                href={comment.settingsUrl}
              >
                {commentEmail1Labels.settings}
              </Link>
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
