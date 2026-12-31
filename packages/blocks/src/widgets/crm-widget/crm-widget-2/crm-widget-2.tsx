import { useLocaleTag, useVocabulary } from '@tc96/primitives/lib/locale'
import {
  ChatCircleIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
} from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { resolveInitials } from '@tc96/core/helpers/initials'
import { type ReactElement, useId } from 'react'
import { WidgetActivityEntries } from '@tc96/patterns/widgets/shared/widget-activity-entries'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { whatsappHref } from '../shared/whatsapp-href'
import { CrmWidget2Skeleton } from './crm-widget-2-skeleton'
import { defaultCrmWidget2Labels } from './labels'
import type { CrmWidget2Props } from './types'

/** Card with a contact summary, channel buttons and recent activity. */
export function CrmWidget2({
  action,
  className,
  company,
  email,
  entries,
  error,
  expand,
  jobTitle,
  labels: labelsProp,
  locale: localeProp,
  now,
  onRetry,
  pending,
  person,
  phone,
  schema,
  tags,
  timeZone,
  whatsapp,
  ...props
}: Readonly<CrmWidget2Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const { property } = useVocabulary()
  const labels = {
    email: property.email,
    ...defaultCrmWidget2Labels,
    ...labelsProp,
  }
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
    <Widget
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending || (!error && !person)}
      skeleton={<CrmWidget2Skeleton />}
      aria-labelledby={titleId}
      className={className}
      data-widget="contact"
      {...props}
    >
      {person ? (
        <div className="flex items-start gap-3">
          <span className="flex shrink-0 rounded-full border border-input bg-card">
            <Avatar size="xl">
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
      ) : null}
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
              {labels[channel.id]}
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
            {labels.activities}
          </h4>
          <ExpandableList items={entries} {...expand}>
            {(shown) => (
              <WidgetActivityEntries
                aria-label={labels.activities}
                emptyLabel={labels.empty}
                entries={shown}
                locale={locale}
                now={now}
                schema={schema}
                timeZone={timeZone}
              />
            )}
          </ExpandableList>
        </div>
      ) : null}
    </Widget>
  )
}
