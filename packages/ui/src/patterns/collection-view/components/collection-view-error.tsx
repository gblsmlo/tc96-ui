'use client'

import { Button } from '@tc96/ui/button'
import type { ReactNode } from 'react'
import { StateSurface } from '../../surfaces/state/composition/state-surface/state-surface'
import type { CollectionViewTexts } from '../types/definition'

export interface CollectionViewErrorProps {
  texts: CollectionViewTexts
  onRetry: () => void
}

export function CollectionViewError({
  onRetry,
  texts,
}: Readonly<CollectionViewErrorProps>): ReactNode {
  return (
    <StateSurface
      actions={
        <Button onClick={onRetry} size="sm" variant="outline">
          {texts.retry}
        </Button>
      }
      description={texts.errorDescription}
      kind="error"
      title={texts.errorTitle}
    />
  )
}
