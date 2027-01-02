import {
  BrowserIcon,
  FileTextIcon,
  FilmSlateIcon,
  ImageSquareIcon,
  NotepadIcon,
  WaveformIcon,
} from '@phosphor-icons/react'
import type { PropertyIcon } from '@tc96/patterns/properties/core'
import type {
  RecordGroupListItem,
  RecordGroupTone,
} from '@tc96/patterns/records/record-group/core'

const documentIcons: Readonly<Record<string, PropertyIcon>> = {
  audio: WaveformIcon,
  document: FileTextIcon,
  image: ImageSquareIcon,
  link: BrowserIcon,
  note: NotepadIcon,
  video: FilmSlateIcon,
}

const documentTones: Readonly<Record<string, RecordGroupTone>> = {
  audio: 'success',
  document: 'info',
  image: 'neutral',
  link: 'neutral',
  note: 'warning',
  video: 'danger',
}

/** The props of the group of documents, with the icon `documents-1` gives to each type and a tone of the group. */
export function documentsGroup<
  P extends {
    icons?: Readonly<Record<string, PropertyIcon>>
    value?: readonly RecordGroupListItem[]
  },
>(props: P): P {
  return {
    ...props,
    icons: { ...props.icons, ...documentIcons },
    value: props.value?.map((item) => ({
      ...item,
      tone: item.tone ?? documentTones[item.icon ?? 'document'],
    })),
  }
}
