import { CodeIcon, PlugsConnectedIcon } from '@phosphor-icons/react'

export const product = {
  description:
    'Blocks prontos para produção, patterns reutilizáveis e um registro para montar interfaces bem acabadas em menos tempo.',
  highlights: [
    {
      icon: (
        <CodeIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      ),
      id: 'source',
      label: 'Instalado como código-fonte',
    },
    {
      icon: (
        <PlugsConnectedIcon
          aria-hidden="true"
          className="size-4 text-muted-foreground"
        />
      ),
      id: 'agents',
      label: 'Pronto para agentes',
    },
  ],
  primaryAction: { href: '#planos', label: 'Começar agora' },
  secondaryAction: { href: '#blocks', label: 'Ver os blocks' },
  title: 'UX & UI de produto',
  titleAccent: 'feitas para agents de IA',
}
