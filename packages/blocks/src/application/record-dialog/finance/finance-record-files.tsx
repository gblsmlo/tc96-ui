'use client'

import { PaperclipIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { useRef } from 'react'
import type { FinanceRecordDialogLabels } from './types'
import { financeRecordDialogVariants } from './variants'

const sameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified

interface FinanceRecordFilesProps {
  ariaLabel: string
  files: readonly File[]
  labels: FinanceRecordDialogLabels['files']
  onChange: (files: readonly File[]) => void
}

/** A file picker that lists the chosen files and removes them. Internal to `FinanceRecordDialog`. */
export function FinanceRecordFiles({
  ariaLabel,
  files,
  labels,
  onChange,
}: Readonly<FinanceRecordFilesProps>) {
  const input = useRef<HTMLInputElement>(null)

  return (
    <div className={financeRecordDialogVariants({ part: 'files' })}>
      <input
        aria-label={ariaLabel}
        className="sr-only"
        multiple
        onChange={(event) => {
          const added = Array.from(event.target.files ?? []).filter(
            (file) => !files.some((held) => sameFile(held, file)),
          )
          onChange([...files, ...added])
          event.target.value = ''
        }}
        ref={input}
        tabIndex={-1}
        type="file"
      />
      <ul className={financeRecordDialogVariants({ part: 'fileList' })}>
        {files.map((file, index) => (
          <li
            className={financeRecordDialogVariants({ part: 'file' })}
            key={`${file.name}-${file.size}-${file.lastModified}`}
          >
            <span className="truncate">{file.name}</span>
            <Button
              aria-label={labels.remove(file.name)}
              onClick={() => onChange(files.filter((_, at) => at !== index))}
              size="icon-xs"
              type="button"
              variant="ghost"
            >
              <XIcon aria-hidden />
            </Button>
          </li>
        ))}
      </ul>
      <Button
        onClick={() => input.current?.click()}
        size="sm"
        type="button"
        variant="ghost"
      >
        <PaperclipIcon aria-hidden />
        {labels.add}
      </Button>
    </div>
  )
}
