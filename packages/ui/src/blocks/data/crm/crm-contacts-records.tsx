import { BuildingsIcon, UserIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { DataCollectionListRow } from '../shared/collection/data-collection-record-parts'
import {
  CrmContactsArchivedMark,
  type CrmContactsFieldContext,
  CrmContactsPhoneField,
  type CrmContactsRow,
  CrmContactsTagsField,
  crmContactsSectorLabel,
} from './crm-contacts-fields'

const presentParts = (parts: readonly (string | null | undefined)[]) =>
  parts.filter((part): part is string => Boolean(part))

export const renderCrmContactsListRow =
  (context: CrmContactsFieldContext) => (item: CrmContactsRow) => {
    const { labels, onOpen, variant } = context
    const Icon = variant === 'people' ? UserIcon : BuildingsIcon
    return (
      <DataCollectionListRow
        caption={presentParts(
          variant === 'people'
            ? [item.email, item.document]
            : [item.document, crmContactsSectorLabel(context, item)],
        )}
        fields={
          <>
            <CrmContactsPhoneField context={context} item={item} />
            <CrmContactsTagsField context={context} item={item} />
          </>
        }
        icon={
          <IconFrame shape="rounded" size="sm">
            <Icon aria-hidden="true" />
          </IconFrame>
        }
        mark={
          item.archived ? (
            <CrmContactsArchivedMark context={context} item={item} />
          ) : undefined
        }
        onOpen={onOpen ? () => onOpen(item.id) : undefined}
        openLabel={labels.openRecord(item.name)}
        title={item.name}
      />
    )
  }
