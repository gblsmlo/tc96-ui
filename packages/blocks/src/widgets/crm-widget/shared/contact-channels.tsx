import {
  EnvelopeSimpleIcon,
  PhoneIcon,
  WhatsappLogoIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import { whatsappHref } from './whatsapp-href'

// The icon sets of the vocabulary would bring every icon into the bundle of the app.
const icons = {
  email: EnvelopeSimpleIcon,
  phone: PhoneIcon,
  whatsapp: WhatsappLogoIcon,
}

/** The channels of a contact; one left out has no link. */
export interface ContactChannelsData {
  email?: string
  phone?: string
  whatsapp?: string
}

/** One link per channel of the contact, drawn as its icon. */
export function ContactChannels({
  email,
  labels,
  phone,
  whatsapp,
}: Readonly<
  ContactChannelsData & {
    labels: Record<keyof ContactChannelsData, string>
  }
>): ReactElement[] {
  const channels = [
    { href: phone && `tel:${phone}`, id: 'phone' },
    { href: whatsapp && whatsappHref(whatsapp), id: 'whatsapp' },
    { href: email && `mailto:${email}`, id: 'email' },
  ] as const

  return channels.flatMap(({ href, id }) => {
    if (!href) return []
    const Icon = icons[id]
    return (
      <Button
        aria-label={labels[id]}
        data-channel={id}
        key={id}
        render={
          <a
            href={href}
            {...(id === 'whatsapp'
              ? { rel: 'noreferrer', target: '_blank' }
              : {})}
          />
        }
        size="icon"
        title={labels[id]}
        variant="secondary"
      >
        <Icon aria-hidden="true" />
      </Button>
    )
  })
}
