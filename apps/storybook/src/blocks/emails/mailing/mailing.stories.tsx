import { mailing1Labels } from '@tc96/locales/pt-BR/blocks/emails/mailing'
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
import { articles, mailing } from './fixtures/mailing-1.ts'

/** The e-mails a company sends to everyone on its list, built with React Email. */
const meta = preview.meta({
  component: Html,
  decorators: [withEmailFrame],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Emails/Mailing',
})

/** For the news of the month: some articles, one button to all of them and the way to leave the list. */
export const Mailing1 = meta.story({
  name: 'Mailing1',
  render: () => (
    <Tailwind config={emailTheme}>
      <Html lang="pt-BR">
        <Head />
        <Preview>{mailing.intro}</Preview>
        <Body
          className="m-0 bg-background px-4 py-10 font-sans [word-break:break-word] text-foreground"
          lang="pt-BR"
        >
          <Container className="mx-auto max-w-lg">
            <Text className="m-0 mb-6 text-center text-base font-semibold">
              {mailing.appName}
            </Text>
            <Section className="rounded-2xl border border-solid border-border bg-card p-8">
              <Heading as="h1" className="m-0 mb-2 text-xl font-semibold">
                {mailing.title}
              </Heading>
              <Text className="m-0 text-sm text-muted-foreground">
                {mailing.intro}
              </Text>
              {articles.map((article) => (
                <Section key={article.id}>
                  <Hr className="my-6 border-border" />
                  <Heading as="h2" className="m-0 mb-1 text-base font-semibold">
                    <Link
                      className="text-foreground underline"
                      href={article.url}
                    >
                      {article.title}
                    </Link>
                  </Heading>
                  <Text className="m-0 text-sm">{article.excerpt}</Text>
                </Section>
              ))}
              <Hr className="my-6 border-border" />
              <Button
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                href={mailing.allUrl}
              >
                {mailing1Labels.all}
              </Button>
            </Section>
            <Text className="m-0 mt-6 text-center text-xs text-muted-foreground">
              {mailing1Labels.reason(mailing.appName)}{' '}
              <Link
                className="text-muted-foreground underline"
                href={mailing.unsubscribeUrl}
              >
                {mailing1Labels.unsubscribe}
              </Link>
            </Text>
            <Text className="m-0 mt-2 text-center text-xs text-muted-foreground">
              {mailing.address}
            </Text>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  ),
})
