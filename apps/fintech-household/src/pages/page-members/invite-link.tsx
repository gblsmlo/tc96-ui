import { Button, Input, Text, useCopyToClipboard } from '@tc96/ui/web'
import type { Invite } from '../../domain/types.ts'

export function InviteLink({ email, id }: Readonly<Invite>) {
  const { copyToClipboard, isCopied } = useCopyToClipboard()
  const link = new URL(`/invite/${id}`, window.location.origin).href

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-1">
      <Text role="status" size="sm">
        Convite criado. Envie este link para {email}.
      </Text>
      <div className="flex gap-2">
        <Input
          aria-label="Link do convite"
          className="min-w-0 flex-1"
          onFocus={(event) => event.currentTarget.select()}
          readOnly
          value={link}
        />
        <Button onClick={() => copyToClipboard(link)} variant="outline">
          {isCopied ? 'Copiado' : 'Copiar link'}
        </Button>
      </div>
    </div>
  )
}
