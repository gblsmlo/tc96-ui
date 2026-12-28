import { DotsThreeIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Text } from '@tc96/primitives/text'
import {
  RecordSingleTitle,
  type RecordSingleTitleEditing,
} from './record-single-header'
import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
} from './types'

interface HeadingProps extends RecordSingleHeadingProps {
  /** Shows the photo or the initials before the title. */
  avatar?: boolean
  editing?: RecordSingleTitleEditing
  icons: Readonly<Record<string, PropertyIcon>>
  labels: RecordSingleHeadingLabels
  pending: boolean
  title?: string
}

/** The title of the record with its photo, the line that tells it apart and the menu of the whole record. */
export function RecordSingleHeading({
  avatar = false,
  editing,
  icons,
  imageUrl,
  labels,
  moreActions = [],
  onMoreAction,
  pending,
  subtitle,
  title,
}: Readonly<HeadingProps>) {
  const heading = (
    <RecordSingleTitle
      editing={editing}
      loadingLabel={labels.loading}
      pending={pending}
      title={title}
    />
  )
  if (pending) return heading

  return (
    <div className="flex items-start gap-3">
      {avatar && title ? (
        <Avatar aria-hidden="true" size="xl">
          {imageUrl ? <AvatarImage alt="" src={imageUrl} /> : null}
          <AvatarFallback>{getInitials(title)}</AvatarFallback>
        </Avatar>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {heading}
        {subtitle ? (
          <Text foreground="muted" render={<p />} size="sm">
            {subtitle}
          </Text>
        ) : null}
      </div>
      {onMoreAction ? (
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={moreActions.map((action) => ({
            ...action,
            icon: action.icon ? icons[action.icon] : undefined,
          }))}
          label={labels.moreActions}
          onSelect={onMoreAction}
        />
      ) : null}
    </div>
  )
}
