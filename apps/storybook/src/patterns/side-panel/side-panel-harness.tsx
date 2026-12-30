import type { SidePanelProps } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'

export const sidePanelArgs = {
  children: (
    <p className="text-sm">
      Envia a mensagem de boas-vindas quando o contato entra no fluxo.
    </p>
  ),
  closeLabel: 'Fechar',
  description: 'Mensagem',
  footer: (
    <Button size="sm" variant="secondary">
      Testar passo
    </Button>
  ),
  resize: { label: 'Largura do painel' },
  title: 'Boas-vindas',
} satisfies SidePanelProps
