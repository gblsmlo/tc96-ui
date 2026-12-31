import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  RichTextEditor,
  type RichTextMention,
  type RichTextValue,
  useRichTextEditor,
} from '@tc96/patterns/rich-text-editor'
import { cn } from '@tc96/utils'
import { useEffect, useMemo, useRef, useState } from 'react'
import { defaultContentEditor2Labels } from './labels'
import type { ContentEditor2Props, ContentEditor2Settings } from './types'
import { WikiOutlineRail } from './wiki-outline'
import { WikiPageStrip } from './wiki-page-strip'
import { WikiTableBar } from './wiki-table-bar'

const defaultSettings: ContentEditor2Settings = {
  fullWidth: false,
  locked: false,
  smallText: false,
}

/**
 * A wiki page: a rich text editor with `@` mentions, a heading outline, table controls and a strip with the save state and the page settings (full width, small text, lock). Composes the `RichTextEditor` pattern with a COSS `AlertDialog` to confirm table removal. It never persists: `onSave` belongs to the consumer.
 */
export function ContentEditor2({
  className,
  defaultSettings: settingsProp,
  defaultValue,
  labels: labelsProp,
  locale: localeProp,
  onSave,
  onSettingsChange,
  people = [],
  saveDelay = 800,
}: Readonly<ContentEditor2Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = {
    ...defaultContentEditor2Labels,
    ...labelsProp,
    blockKinds: {
      ...defaultContentEditor2Labels.blockKinds,
      ...labelsProp?.blockKinds,
    },
  }
  const [settings, setSettings] = useState<ContentEditor2Settings>({
    ...defaultSettings,
    ...settingsProp,
  })
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const mentions = useMemo<RichTextMention[]>(
    () =>
      people.map((person) => ({
        avatar: {
          fallback: getInitials(person.name),
          ...(person.image ? { url: person.image } : {}),
        },
        id: person.id,
        label: person.name,
      })),
    [people],
  )

  const editor = useRichTextEditor({
    ...(defaultValue ? { defaultValue } : {}),
    features: { h1: true },
    mentions,
  })

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleValueChange = (value: RichTextValue) => {
    if (!onSave) return
    setSaveStatus('saving')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      onSave(value)
      setSaveStatus('saved')
    }, saveDelay)
  }

  const handleSettingChange = (
    key: keyof ContentEditor2Settings,
    value: boolean,
  ) => {
    const next = { ...settings, [key]: value }
    setSettings(next)
    onSettingsChange?.(next)
  }

  return (
    <div
      className={cn('w-full', className)}
      data-slot="content-editor-2"
      data-width={settings.fullWidth ? 'full' : 'page'}
    >
      <div
        className={cn(
          'relative mx-auto w-full',
          settings.fullWidth ? 'max-w-none' : 'max-w-4xl',
        )}
      >
        <RichTextEditor
          locale={locale}
          aria-label={labels.editor}
          contentLabels={labels.content}
          blockLabels={{
            blockquote: labels.blockKinds.blockquote,
            h2: labels.blockKinds.h2,
            h3: labels.blockKinds.h3,
            ol: labels.blockKinds.ol,
            ul: labels.blockKinds.ul,
          }}
          contentClassName={cn(
            'min-h-96 px-6 pt-10 pb-24 sm:px-12 lg:pe-16',
            settings.smallText ? 'text-sm' : 'text-base',
          )}
          editor={editor}
          mentionEmptyLabel={labels.mentionEmpty}
          mentionLabel={labels.mention}
          mentions={mentions}
          onValueChange={handleValueChange}
          paragraphLabel={labels.blockKinds.p}
          placeholder={labels.placeholder}
          readOnly={settings.locked}
          slashMenuEmptyLabel={labels.slashMenuEmpty}
          slashMenuLabel={labels.slashMenu}
          toolbar={
            <>
              <WikiPageStrip
                labels={labels}
                onSettingChange={handleSettingChange}
                saveStatus={onSave ? saveStatus : null}
                settings={settings}
              />
              <WikiTableBar labels={labels} />
            </>
          }
        >
          <WikiOutlineRail labels={labels} />
        </RichTextEditor>
      </div>
    </div>
  )
}
