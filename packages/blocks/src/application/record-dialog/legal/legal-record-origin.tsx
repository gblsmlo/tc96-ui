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
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { useState } from 'react'
import { formatLegalRecordNumber } from './number'
import type { LegalRecordDialogLabels, LegalRecordDialogProps } from './types'
import { legalRecordDialogVariants } from './variants'

interface LegalRecordOriginProps
  extends Pick<
    LegalRecordDialogProps,
    | 'className'
    | 'heldNumbers'
    | 'onOpenChange'
    | 'onOpenHeld'
    | 'onSearch'
    | 'open'
  > {
  labels: LegalRecordDialogLabels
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

/** The first step of `LegalRecordDialog`: the choice between a lookup by number, a manual lawsuit, an import by OAB and a matter. Internal to `LegalRecordDialog`. */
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
      <div className={legalRecordDialogVariants({ part: 'stack' })}>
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
        <div className={legalRecordDialogVariants({ part: 'options' })}>
          {choices.map((choice) => {
            const ChoiceIcon = choiceIcons[choice]
            return (
              <button
                className={legalRecordDialogVariants({ part: 'option' })}
                key={choice}
                onClick={() => onChoose(choice)}
                type="button"
              >
                <IconFrame shape="rounded" size="sm">
                  <ChoiceIcon aria-hidden />
                </IconFrame>
                <span
                  className={legalRecordDialogVariants({ part: 'optionBody' })}
                >
                  <span
                    className={legalRecordDialogVariants({
                      part: 'optionTitle',
                    })}
                  >
                    {labels.origin.options[choice].title}
                  </span>
                  <span
                    className={legalRecordDialogVariants({
                      part: 'description',
                    })}
                  >
                    {labels.origin.options[choice].description}
                  </span>
                </span>
                <CaretRightIcon
                  aria-hidden
                  className={legalRecordDialogVariants({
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
