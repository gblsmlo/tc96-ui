import {
  CaretRightIcon,
  FolderOpenIcon,
  InfoIcon,
  MagnifyingGlassIcon,
  PencilSimpleLineIcon,
} from '@phosphor-icons/react'
import { Field } from '@tc96/primitives/field'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import { RecordDialog } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { useState } from 'react'
import { formatLegalRecordNumber } from './number'
import type { RecordDialogLegal1Labels, RecordDialogLegal1Props } from './types'
import { recordDialogLegal1Variants } from './variants'

interface LegalRecordOriginProps extends Pick<
  RecordDialogLegal1Props,
  | 'className'
  | 'heldNumbers'
  | 'onOpenChange'
  | 'onOpenHeld'
  | 'onSearch'
  | 'open'
> {
  labels: RecordDialogLegal1Labels
  onChoose: (choice: 'oab' | 'matter' | 'manual') => void
  onContinue: (number: string) => void
  validateNumber: (number: string) => boolean
}

const choices = ['oab', 'matter', 'manual'] as const

const choiceIcons = {
  manual: PencilSimpleLineIcon,
  matter: FolderOpenIcon,
  oab: MagnifyingGlassIcon,
} as const

/** The first step of `RecordDialogLegal1`: the choice between a lookup by number, a manual lawsuit, an import by OAB and a matter. Internal to `RecordDialogLegal1`. */
export function LegalRecordOrigin({
  className,
  heldNumbers = [],
  labels,
  onChoose,
  onContinue,
  onOpenChange,
  onOpenHeld,
  onSearch,
  open,
  validateNumber,
}: Readonly<LegalRecordOriginProps>) {
  const [number, setNumber] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const valid = validateNumber(number)
  const held = valid && heldNumbers.includes(number)
  const text = labels.forms.origin

  const handleSubmit = async () => {
    setErrorMessage(null)
    try {
      if (held) {
        onOpenHeld?.(number)
        return true
      }
      await onSearch?.({ number, source: 'number' })
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : labels.failed)
      return false
    }
    onContinue(number)
    return false
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      className={className}
      errorMessage={errorMessage}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) {
          setNumber('')
          setErrorMessage(null)
        }
      }}
      onSubmit={handleSubmit}
      open={open}
      size="small"
      submitDisabled={!valid}
      submitLabel={held ? labels.origin.open : labels.origin.continue}
      submitOnModEnter
      submittingLabel={text.saving}
      title={text.createTitle}
      titleAncestor={text.titleAncestor}
    >
      <div className={recordDialogLegal1Variants({ part: 'stack' })}>
        <Field>
          <div className="flex items-center gap-1">
            <span className="font-medium text-sm">
              {labels.origin.numberLabel}
            </span>
            <Tooltip>
              <TooltipTrigger
                aria-label={labels.origin.help}
                className="text-muted-foreground"
                render={<button type="button" />}
              >
                <InfoIcon aria-hidden />
              </TooltipTrigger>
              <TooltipPopup>{labels.origin.help}</TooltipPopup>
            </Tooltip>
          </div>
          <Input
            aria-label={labels.origin.numberLabel}
            autoFocus
            inputMode="numeric"
            onChange={(event) =>
              setNumber(formatLegalRecordNumber(event.target.value))
            }
            placeholder={labels.origin.numberPlaceholder}
            value={number}
          />
        </Field>
        <div className={recordDialogLegal1Variants({ part: 'options' })}>
          {choices.map((choice) => {
            const ChoiceIcon = choiceIcons[choice]
            return (
              <button
                className={recordDialogLegal1Variants({ part: 'option' })}
                key={choice}
                onClick={() => onChoose(choice)}
                type="button"
              >
                <IconFrame shape="rounded" size="sm">
                  <ChoiceIcon aria-hidden />
                </IconFrame>
                <span
                  className={recordDialogLegal1Variants({ part: 'optionBody' })}
                >
                  <span
                    className={recordDialogLegal1Variants({
                      part: 'optionTitle',
                    })}
                  >
                    {labels.origin.options[choice].title}
                  </span>
                  <span
                    className={recordDialogLegal1Variants({
                      part: 'description',
                    })}
                  >
                    {labels.origin.options[choice].description}
                  </span>
                </span>
                <CaretRightIcon
                  aria-hidden
                  className={recordDialogLegal1Variants({
                    part: 'optionChevron',
                  })}
                />
              </button>
            )
          })}
        </div>
      </div>
    </RecordDialog>
  )
}
