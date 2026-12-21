import {
  ChatCircleIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
} from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import { resolveInitials } from '@tc96/core/helpers/initials'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import type { ActivityDefinition, ActivityEntry } from '../../activity/core'
import type { AvatarStackPerson } from '../shared/avatar-stack'
import type { WidgetExpandProps } from '../shared/expandable-list'
import { WidgetShell } from '../shared/widget-shell'
import { WidgetActivityEntries } from './widget-activity-entries'

/** Button labels of the contact channels. */
export interface ContactChannelLabels {
  /** Label of the e-mail button. */
  email: string
  /** Label of the phone button. */
  phone: string
  /** Label of the WhatsApp button. */
  whatsapp: string
}

/** A tag shown under the contact name. */
export interface ContactTag {
  /** Stable key of the tag. */
  id: string
  /** Tag text. */
  label: ReactNode
}

/** Props of `ContactWidget`. */
export interface ContactWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown beside the contact, such as a menu. */
  action?: ReactNode
  /** Title of the activity section. Defaults to `Atividade recente`. */
  activitiesLabel?: string
  /**
   * Labels of the channel buttons. Defaults to `E-mail`, `Ligar` and
   * `WhatsApp`.
   */
  channelLabels?: ContactChannelLabels
  /** Company name shown after the job title. */
  company?: ReactNode
  /** E-mail address; adds a `mailto:` button. */
  email?: string
  /** Collapse settings of the activity list. */
  expand?: WidgetExpandProps
  /**
   * Recent activity of the contact, with `at` as an ISO 8601 instant; the
   * section is hidden when omitted and shows the empty text when it is `[]`.
   */
  entries?: readonly ActivityEntry[]
  /** Text shown when `entries` is empty. */
  emptyLabel?: ReactNode
  /** The language of the activity times; `pt-BR` by default. */
  locale?: string
  /** The reference instant of the relative times; without it, the time of the first render. */
  now?: Date
  /** The contact; its label is the card title. */
  person: AvatarStackPerson
  /** Phone number; adds a `tel:` button. */
  phone?: string
  /** Job title shown under the name. */
  jobTitle?: ReactNode
  /** Resolves the connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** Tags shown under the name. */
  tags?: readonly ContactTag[]
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
  /**
   * Phone number for WhatsApp; adds a button that opens `wa.me` in a new tab.
   */
  whatsapp?: string
}

const defaultChannelLabels: ContactChannelLabels = {
  email: 'E-mail',
  phone: 'Ligar',
  whatsapp: 'WhatsApp',
}

/** Builds the `wa.me` link of a phone number, keeping only its digits. */
export function whatsappHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}`
}

/** Card with a contact summary, channel buttons and recent activity. */
export function ContactWidget({
  action,
  activitiesLabel = 'Atividade recente',
  channelLabels = defaultChannelLabels,
  className,
  company,
  email,
  entries,
  expand,
  emptyLabel,
  jobTitle,
  locale,
  now,
  person,
  phone,
  schema,
  tags,
  timeZone,
  whatsapp,
  ...props
}: Readonly<ContactWidgetProps>): ReactElement {
  const titleId = useId()
  const channels = [
    email
      ? {
          href: `mailto:${email}`,
          icon: EnvelopeSimpleIcon,
          id: 'email' as const,
        }
      : null,
    phone
      ? { href: `tel:${phone}`, icon: PhoneIcon, id: 'phone' as const }
      : null,
    whatsapp
      ? {
          href: whatsappHref(whatsapp),
          icon: ChatCircleIcon,
          id: 'whatsapp' as const,
        }
      : null,
  ].filter((channel) => channel !== null)

  return (
    <WidgetShell
      aria-labelledby={titleId}
      className={className}
      data-widget="contact"
      {...props}
    >
      <CardPanel className="grid gap-5 p-5">
        <div className="flex items-start gap-3">
          <span className="flex shrink-0 rounded-full border border-input bg-card">
            <Avatar className="[--avatar-size:--spacing(12)]">
              {person.imageUrl ? (
                <AvatarImage alt="" src={person.imageUrl} />
              ) : null}
              <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
            </Avatar>
          </span>
          <div className="grid min-w-0 flex-1 gap-1">
            <h3 className="truncate font-semibold text-base" id={titleId}>
              {person.label}
            </h3>
            {jobTitle || company ? (
              <p className="truncate text-muted-foreground text-sm">
                {jobTitle}
                {jobTitle && company ? ' · ' : null}
                {company}
              </p>
            ) : null}
            {tags?.length ? (
              <ul
                className="flex flex-wrap gap-1 pt-1"
                data-slot="contact-tags"
              >
                {tags.map((tag) => (
                  <li key={tag.id}>
                    <Badge variant="outline">{tag.label}</Badge>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {action}
        </div>
        {channels.length ? (
          <div className="flex flex-wrap gap-2" data-slot="contact-channels">
            {channels.map((channel) => (
              <Button
                data-channel={channel.id}
                key={channel.id}
                render={
                  <a
                    href={channel.href}
                    {...(channel.id === 'whatsapp'
                      ? { rel: 'noreferrer', target: '_blank' }
                      : {})}
                  />
                }
                size="sm"
                variant="outline"
              >
                <channel.icon aria-hidden="true" />
                {channelLabels[channel.id]}
              </Button>
            ))}
          </div>
        ) : null}
        {entries ? (
          <div className="grid gap-3">
            <h4
              className="text-muted-foreground text-sm"
              id={`${titleId}-activities`}
            >
              {activitiesLabel}
            </h4>
            <WidgetActivityEntries
              aria-label={activitiesLabel}
              emptyLabel={emptyLabel}
              entries={entries}
              expand={expand}
              locale={locale}
              now={now}
              schema={schema}
              timeZone={timeZone}
            />
          </div>
        ) : null}
      </CardPanel>
    </WidgetShell>
  )
}
