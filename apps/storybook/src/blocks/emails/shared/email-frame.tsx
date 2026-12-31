import type { Decorator } from '@storybook/react-vite'
import { cloneElement, type ReactElement, useEffect, useState } from 'react'
import { render, type TailwindProps } from 'react-email'
import { emailThemeOf } from './email-theme-of.ts'

function EmailFrame({
  children,
  title,
}: {
  children: ReactElement
  title: string
}) {
  const [html, setHtml] = useState<string>()

  useEffect(() => {
    let current = true
    void render(children).then((result) => {
      if (current) setHtml(result)
    })
    return () => {
      current = false
    }
  }, [children])

  return html === undefined ? null : (
    <iframe className="block h-svh w-full" srcDoc={html} title={title} />
  )
}

/** Shows the HTML the app would send, with the theme of the toolbar, in a document of its own without the CSS of Storybook. */
export const withEmailFrame: Decorator = (_, context) => {
  // `Story()` returns a wrapper, not the <Tailwind> that takes the colors.
  const email = context.originalStoryFn(
    context.args,
    context,
  ) as ReactElement<TailwindProps>

  return (
    <EmailFrame title={context.name}>
      {cloneElement(email, {
        config: emailThemeOf(context.globals.themePreset),
      })}
    </EmailFrame>
  )
}
