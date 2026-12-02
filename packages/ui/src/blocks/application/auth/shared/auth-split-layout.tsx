'use client'

import { Alert, AlertDescription, AlertTitle } from '@tc96/ui/alert'
import type { ReactElement, ReactNode, Ref } from 'react'

export interface AuthSplitLayoutProps {
  /** Ref of the error Alert, which the block focuses when `error` appears. */
  /** Ref of the error Alert, which the block focuses when `error` appears. */
  alertRef?: Ref<HTMLDivElement>
  /** Content rendered inside the component. */
  /** Form and other content of the form column. */
  children: ReactNode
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
  /** Content of the media column, hidden on small screens. */
  /**
   * Content of the pane beside the form (an image, a gradient), hidden on small
   * screens.
   */
  media?: ReactNode
  /** Accessible label of the media pane. */
  /** Accessible label of the media pane. */
  mediaLabel: string
  /** Heading of the form column. */
  /** Heading of the page. */
  title: ReactNode
  /** Ref of the heading, which the block focuses after a state change. */
  /** Ref of the heading, which the block focuses after a state change. */
  titleRef?: Ref<HTMLHeadingElement>
}

/**
 * Two-pane page shell shared by the `-6` auth blocks: a `main` with the form
 * column (logo, title, description, error Alert, content) and a `media` column
 * hidden on small screens.
 */
export function AuthSplitLayout({
  alertRef,
  children,
  description,
  error,
  errorTitle,
  footer,
  logo,
  media,
  mediaLabel,
  title,
  titleRef,
}: Readonly<AuthSplitLayoutProps>): ReactElement {
  return (
    <div className="grid min-h-svh md:grid-cols-2">
      <main className="flex flex-col gap-6 p-6 md:p-10">
        {logo ? <div className="flex">{logo}</div> : null}
        <div className="flex flex-1 items-center justify-center">
          <div className="flex w-full max-w-sm flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h1
                className="font-semibold text-2xl outline-none"
                ref={titleRef}
                tabIndex={titleRef ? -1 : undefined}
              >
                {title}
              </h1>
              {description ? (
                <p className="text-muted-foreground text-sm">{description}</p>
              ) : null}
            </div>
            {error ? (
              <Alert ref={alertRef} tabIndex={-1} variant="error">
                <AlertTitle>{errorTitle}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
            {children}
            {footer ? (
              <div
                className="mt-6 flex flex-wrap items-center gap-1 text-muted-foreground text-sm"
                data-slot="auth-footer"
              >
                {footer}
              </div>
            ) : null}
          </div>
        </div>
      </main>
      {media ? (
        <aside
          aria-label={mediaLabel}
          className="hidden p-4 md:flex md:flex-col"
        >
          <div className="flex-1 overflow-hidden rounded-xl border">
            {media}
          </div>
        </aside>
      ) : null}
    </div>
  )
}
