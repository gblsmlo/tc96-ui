'use client'

import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { Textarea } from '@tc96/primitives/textarea'
import type { RecordDialogHeadlineProps } from '../../core'
import { recordDialogDescriptionVariants } from '../../lib/variants'

/** The title and description fields at the top of a record dialog, with hidden labels. */
export function RecordDialogHeadline({
  description,
  descriptionLabel,
  descriptionMinHeight,
  descriptionPlaceholder,
  onDescriptionChange,
  onTitleBlur,
  onTitleChange,
  readOnly = false,
  title,
  titleInputMode,
  titleLabel,
  titlePlaceholder,
}: RecordDialogHeadlineProps) {
  return (
    <div className="grid gap-1" data-slot="record-dialog-headline">
      <Field name="title">
        <FieldLabel className="sr-only">{titleLabel}</FieldLabel>
        <Input
          autoFocus
          className="w-full font-semibold text-lg [&_input]:truncate [&_input]:px-0 [&_input]:placeholder:text-muted-foreground/60 [&_input]:focus:placeholder:text-muted-foreground"
          inputMode={titleInputMode}
          onBlur={onTitleBlur}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder={titlePlaceholder}
          readOnly={readOnly}
          unstyled
          value={title}
        />
      </Field>
      {descriptionLabel === undefined ? null : (
        <Field name="description">
          <FieldLabel className="sr-only">{descriptionLabel}</FieldLabel>
          <Textarea
            className={recordDialogDescriptionVariants({
              minHeight: descriptionMinHeight,
            })}
            onChange={
              onDescriptionChange
                ? (event) => onDescriptionChange(event.target.value)
                : undefined
            }
            placeholder={descriptionPlaceholder}
            readOnly={readOnly}
            unstyled
            value={description}
          />
        </Field>
      )}
    </div>
  )
}
