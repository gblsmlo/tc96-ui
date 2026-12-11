'use client'

import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type { CollectionViewSlotProps } from '@tc96/ui/patterns/collection-view/parts'
import { Switch } from '@tc96/ui/switch'
import { useId } from 'react'
import type { teamView } from './team-view'
import type { TeamPartsOptions } from './types'

type TeamSlotProps = CollectionViewSlotProps<typeof teamView, TeamPartsOptions>

/** Mostrar membros pausados, drawn only when `options.showPaused` is set: a switch that reports the `showPaused` event with the next value. */
export function TeamShowPaused({ options, report, texts }: TeamSlotProps) {
  const labelId = useId()
  if (options.showPaused === undefined) return null
  return (
    <div className="flex items-center gap-2" data-slot="team-show-paused">
      <span className="whitespace-nowrap text-sm" id={labelId}>
        {texts.pausedMembers}
      </span>
      <Switch
        aria-labelledby={labelId}
        checked={options.showPaused}
        onCheckedChange={(checked) =>
          report({ event: 'showPaused', payload: checked, type: 'event' })
        }
      />
    </div>
  )
}

/** The pagination with Linhas por página, drawn only when `options.pageCount` is set: a page button reports the `page` event and a size pick the `pageSize` event. The consumer moves to page 1 after a size pick. */
export function TeamPagination({ options, report, texts }: TeamSlotProps) {
  const { page = 1, pageCount, pageSize, pageSizeOptions, total } = options
  if (pageCount === undefined) return null
  const sizes =
    pageSize === undefined
      ? pageSizeOptions
      : [...new Set([...pageSizeOptions, pageSize])].sort((a, b) => a - b)

  return (
    <CollectionPagination
      buttonLabels={{
        first: texts.firstPage,
        last: texts.lastPage,
        next: texts.nextPage,
        previous: texts.previousPage,
      }}
      formatRange={(first, last, count) =>
        texts.pageRange
          .replace('{first}', String(first))
          .replace('{last}', String(last))
          .replace('{total}', String(count))
      }
      label={texts.pagination}
      onPageChange={(next) =>
        report({ event: 'page', payload: next, type: 'event' })
      }
      onPageSizeChange={(size) =>
        report({ event: 'pageSize', payload: size, type: 'event' })
      }
      page={page}
      pageCount={pageCount}
      pageSize={pageSize}
      pageSizeLabel={texts.pageSize}
      pageSizeOptions={sizes}
      total={total}
    />
  )
}
