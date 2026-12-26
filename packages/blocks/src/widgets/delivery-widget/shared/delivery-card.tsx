import { ClockIcon, MapPinIcon, PackageIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  Widget,
  type WidgetVariant,
} from '@tc96/patterns/widgets/shared/widget'
import { cn } from '@tc96/utils'
import { type ReactNode, useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { DeliverySkeleton } from './delivery-skeleton'
import { defaultDeliveryLabels } from './labels'
import type { DeliveryProps } from './types'

function DetailRow({
  children,
  icon,
  label,
}: Readonly<{ children: ReactNode; icon: ReactNode; label: string }>) {
  return (
    <div className="flex items-center gap-3">
      <dt className="text-muted-foreground">
        <span className="sr-only">{label}</span>
        {icon}
      </dt>
      <dd className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
        {children}
      </dd>
    </div>
  )
}

/** A `Widget` with a title, an optional actions menu and rows for address, duration and tracking, plus optional notes. It shows its skeleton while there is no delivery and no error. */
export function DeliveryCard({
  actions,
  className,
  delivery,
  error,
  labels: labelsProp,
  onActionSelect,
  onRetry,
  pending,
  variant,
}: Readonly<DeliveryProps & { variant: WidgetVariant }>) {
  const labels = { ...defaultDeliveryLabels, ...labelsProp }
  const notesId = useId()

  return (
    <Widget
      actions={actions}
      actionsLabel={labels.more}
      className={cn('w-full', className)}
      density="medium"
      error={error}
      labels={labels}
      onActionSelect={onActionSelect}
      onRetry={onRetry}
      pending={pending || (!delivery && !error)}
      skeleton={<DeliverySkeleton />}
      title={
        <span className="flex items-center gap-2">
          <IconFrame shape="rounded" size="sm">
            <PackageIcon />
          </IconFrame>
          {labels.title}
        </span>
      }
      variant={variant}
    >
      {delivery ? (
        <div className="grid gap-5">
          <dl className="grid gap-4">
            <DetailRow icon={<MapPinIcon />} label={labels.address}>
              <span>{delivery.address}</span>
              {delivery.addressTag ? (
                <CardBadge {...delivery.addressTag} />
              ) : null}
            </DetailRow>
            <DetailRow icon={<ClockIcon />} label={labels.duration}>
              <span className="tabular-nums">{delivery.duration}</span>
              {delivery.updatedAt ? (
                <span className="text-muted-foreground">
                  {delivery.updatedAt}
                </span>
              ) : null}
            </DetailRow>
            <DetailRow icon={<PackageIcon />} label={labels.tracking}>
              <span className="tabular-nums">{delivery.tracking}</span>
              {delivery.trackingStatus ? (
                <span className="text-muted-foreground">
                  {delivery.trackingStatus}
                </span>
              ) : null}
            </DetailRow>
          </dl>
          {delivery.notes ? (
            <section aria-labelledby={notesId} className="grid gap-1">
              <h3 className="font-medium text-sm" id={notesId}>
                {labels.notes}
              </h3>
              <p className="text-muted-foreground text-sm">{delivery.notes}</p>
            </section>
          ) : null}
        </div>
      ) : null}
    </Widget>
  )
}
