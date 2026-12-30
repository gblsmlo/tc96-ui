import { ArrowSquareOutIcon } from '@phosphor-icons/react'
import {
  RecordPropertyValue,
  type RecordPropertyValueProps,
} from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { type ComponentProps, cloneElement, type ReactElement } from 'react'
import type { RecordSingleProps, RecordSingleSchemas } from './types'

interface CompanyPropertyProps extends RecordPropertyValueProps {
  href?: string
  linkLabel: string
  renderLink?: RecordSingleProps<RecordSingleSchemas>['renderLink']
}

/** The select of the company, whose name opens the list, with its page behind an open icon at the end. An `http` address opens in a new tab. */
export function CompanyProperty({
  href,
  linkLabel,
  renderLink,
  ...props
}: Readonly<CompanyPropertyProps>) {
  const link = href ? (
    /^https?:/i.test(href) ? (
      <a href={href} rel="noreferrer" target="_blank" />
    ) : (
      (renderLink?.(href) ?? <a href={href} />)
    )
  ) : null

  return (
    <span className="flex min-w-0 items-center">
      <RecordPropertyValue {...props} variant="plain" />
      {link
        ? cloneElement(
            link as ReactElement<ComponentProps<'a'>>,
            {
              'aria-label': linkLabel,
              className:
                'flex h-full shrink-0 cursor-pointer items-center px-1.5 opacity-80 transition-opacity hover:opacity-100',
            },
            <ArrowSquareOutIcon aria-hidden className="size-4" />,
          )
        : null}
    </span>
  )
}
