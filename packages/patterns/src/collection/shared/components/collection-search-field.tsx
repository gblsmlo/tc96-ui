'use client'

import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Input } from '@tc96/primitives/input'
import { ToolbarInput } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import { type FormEvent, type ReactElement, useEffect, useState } from 'react'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { defaultCollectionToolbarTexts } from '../../../collection-toolbar/lib/texts'

export interface CollectionSearchFieldProps {
  /** Extra classes for the field. */
  className?: string
  /** Accessible name of the search box. */
  label?: string
  /**
   * Chamado no submit e ao esvaziar, nunca a cada tecla: quem consome escreve o
   * valor na URL, e escrever por tecla empilha uma entrada de histórico por
   * letra digitada.
   */
  onCommit: (value: string) => void
  /** Placeholder text. */
  placeholder?: string
  /** Valor já confirmado. O rascunho até o submit é local. */
  value?: string
}

/**
 * Busca da coleção, à esquerda da toolbar. Compõe dentro do `CollectionToolbar`:
 * o campo se registra no roving focus da toolbar e não monta fora dela.
 *
 * O rascunho é estado local porque ainda não foi escrito em lugar nenhum — não
 * é cópia do valor confirmado, e por isso não concorre com ele. Quando o valor
 * confirmado muda por fora (botão voltar, link compartilhado), o rascunho o
 * reflete.
 */
export function CollectionSearchField({
  className,
  label: labelProp,
  onCommit,
  placeholder: placeholderProp,
  value = '',
}: Readonly<CollectionSearchFieldProps>): ReactElement {
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const label = labelProp ?? texts.search
  const placeholder = placeholderProp ?? texts.search
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onCommit(draft.trim())
  }

  return (
    <form
      className={cn('flex w-full items-center gap-2 sm:w-64', className)}
      onSubmit={submit}
    >
      <MagnifyingGlassIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
      <ToolbarInput
        render={
          <Input
            aria-label={label}
            nativeInput
            onChange={(event) => {
              setDraft(event.target.value)
              if (event.target.value === '') onCommit('')
            }}
            placeholder={placeholder}
            type="search"
            value={draft}
          />
        }
      />
    </form>
  )
}
