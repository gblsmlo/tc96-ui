'use client'

import { Alert, AlertDescription, AlertTitle } from '@tc96/ui/alert'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/ui/card'
import type { ReactElement, ReactNode, Ref } from 'react'

export interface AuthCardProps {
  /** Ref of the error Alert, which the block focuses when `error` appears. */
  /** Ref of the error Alert, which the block focuses when `error` appears. */
  alertRef?: Ref<HTMLDivElement>
  /** Content rendered inside the component. */
  /** Form and other content of the card. */
  children?: ReactNode
  /** Text under the title. */
  /** Text under the title. */
  description?: ReactNode
  /**
   * Message shown in an error Alert above the form; the first invalid control
   * or the alert takes focus when it appears.
   */
  /**
   * Message shown in an error Alert above the form; the first invalid control
   * or the alert takes focus when it appears.
   */
  error?: string
  /** Title of the error Alert. */
  /** Title of the error Alert. */
  errorTitle: string
  /** Content below the card, such as the link to sign up. */
  /** Content below the card, such as the link to sign up. */
  footer?: ReactNode
  /** Brand mark rendered above the title. */
  /** Brand mark rendered above the title. */
  logo?: ReactNode
  /** Content rendered below the card, such as a terms notice. */
  /** Content rendered below the card, such as a terms notice. */
  notice?: ReactNode
  /** Heading of the card. */
  /** Heading of the page. */
  title: ReactNode
  /** Ref of the heading, which the block focuses after a state change. */
  /** Ref of the heading, which the block focuses after a state change. */
  titleRef?: Ref<HTMLDivElement>
}

/**
 * Centered page shell shared by the single-column auth blocks: a `main` with a
 * Card holding the logo, title, description, an error Alert and the content,
 * with a footer and a notice below it.
 */
export function AuthCard({
  alertRef,
  children,
  description,
  error,
  errorTitle,
  footer,
  logo,
  notice,
  title,
  titleRef,
}: Readonly<AuthCardProps>): ReactElement {
  return (
    <main className="flex min-h-svh items-center justify-center p-4 sm:p-6">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Card>
          <CardHeader className="justify-items-center text-center">
            {logo ? (
              <div className="mb-2 flex justify-center">{logo}</div>
            ) : null}
            <CardTitle
              ref={titleRef}
              render={(props) => <h1 {...props} />}
              tabIndex={titleRef ? -1 : undefined}
            >
              {title}
            </CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </CardHeader>
          <CardPanel className="flex flex-col gap-4">
            {error ? (
              <Alert ref={alertRef} tabIndex={-1} variant="error">
                <AlertTitle>{errorTitle}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
            {children}
          </CardPanel>
        </Card>
        {footer ? (
          <div
            className="flex flex-wrap items-center justify-center gap-1 text-muted-foreground text-sm"
            data-slot="auth-footer"
          >
            {footer}
          </div>
        ) : null}
        {notice}
      </div>
    </main>
  )
}
