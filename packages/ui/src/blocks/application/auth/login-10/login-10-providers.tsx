'use client'

import { Button } from '@tc96/ui/button'
import { Separator } from '@tc96/ui/separator'
import type { ReactElement } from 'react'
import type { AuthCommonLabels, AuthProvider } from '../shared/types'

export interface Login10ProvidersProps {
  /** Labels of the provider buttons, already resolved with their defaults. */
  /**
   * Overrides the default (Portuguese) labels; a key left out keeps its
   * default.
   */
  labels: Pick<
    AuthCommonLabels,
    'providerContinue' | 'providersGroup' | 'providersSeparator'
  >
  /** Called with the `id` of the provider button the user chose. */
  /** Called with the `id` of the provider button the user chose. */
  onSelect?: (id: string) => void
  /** True while the consumer submits: disables the provider buttons. */
  /**
   * True while the consumer submits: disables the submit button with a loading
   * state and ignores another submit.
   */
  pending?: boolean
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: readonly AuthProvider[]
}

/**
 * Provider buttons of Login10, followed by the separator that introduces the
 * e-mail form. Composed of Button and Separator.
 */
export function Login10Providers({
  labels,
  onSelect,
  pending = false,
  providers,
}: Readonly<Login10ProvidersProps>): ReactElement | null {
  if (!providers?.length) return null
  return (
    <div className="flex flex-col gap-4">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 text-muted-foreground text-xs"
      >
        <div className="flex-1">
          <Separator />
        </div>
        <span>{labels.providersSeparator}</span>
        <div className="flex-1">
          <Separator />
        </div>
      </div>
      <fieldset className="grid min-w-0 grid-cols-3 gap-2">
        <legend className="sr-only">{labels.providersGroup}</legend>
        {providers.map((provider) => (
          <Button
            aria-label={labels.providerContinue(provider.label)}
            className="w-full min-w-0"
            disabled={pending}
            key={provider.id}
            onClick={() => {
              if (!pending) onSelect?.(provider.id)
            }}
            type="button"
            variant="secondary"
          >
            {provider.icon}
            <span className="truncate">{provider.label}</span>
          </Button>
        ))}
      </fieldset>
    </div>
  )
}
