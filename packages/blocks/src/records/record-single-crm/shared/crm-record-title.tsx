import { DotsThreeIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Text } from '@tc96/primitives/text'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import type { CrmRecordLabels, CrmRecordTitleProps } from './types'

interface TitleProps extends CrmRecordTitleProps {
  /** Shows the photo or the initials before the title. */
  avatar?: boolean
  icons: Readonly<Record<string, PropertyIcon>>
  labels: CrmRecordLabels
  pending: boolean
  title?: string
}

/** The title of the record with its photo, the line that tells it apart and the menu of the whole record. */
export function CrmRecordTitle({
  avatar = false,
  icons,
  imageUrl,
  labels,
  moreActions = [],
  onMoreAction,
  pending,
  subtitle,
  title,
}: Readonly<TitleProps>) {
  const heading = (
    <RecordSingleTitle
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
