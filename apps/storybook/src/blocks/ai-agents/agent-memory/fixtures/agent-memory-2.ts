interface MemoryText {
  description: string
  id: string
  label: string
  limit: number
  readOnly?: boolean
  updatedAt?: string
  updatedBy?: string
  value: string
}

export const memoryTexts: MemoryText[] = [
  {
    description: 'Quem o agente é e como ele fala.',
    id: 'persona',
    label: 'Persona',
    limit: 1000,
    updatedAt: '2026-12-15',
    updatedBy: 'Marina Duarte',
    value:
      'Você é a Lia, assistente comercial da Norte Sistemas. Fala com calma, em frases curtas, e trata o cliente pelo primeiro nome.\n\nQuando não sabe uma resposta, diz que vai confirmar com a equipe e registra a dúvida no cadastro do cliente. Nunca promete prazo nem desconto.',
  },
  {
    description: 'O que vale para toda conversa com clientes.',
    id: 'customer',
    label: 'Clientes',
    limit: 280,
    updatedAt: '2026-12-28',
    updatedBy: 'Lia',
    value:
      'A maioria são pequenos negócios com até 20 funcionários, em São Paulo e Minas Gerais.\n\nPreferem falar pelo WhatsApp de manhã. As dúvidas mais comuns são sobre nota fiscal, segunda via de boleto e troca de plano. Quem está no plano anual fala direto com a Marina.',
  },
  {
    description: 'O que está em andamento e muda toda semana.',
    id: 'focus',
    label: 'Foco da semana',
    limit: 500,
    updatedAt: '2026-12-29',
    updatedBy: 'Rafael Nunes',
    value:
      'Renovar os 12 contratos que vencem em janeiro, começando pela Padaria Aurora e pela Clínica Vida Plena.',
  },
  {
    description: 'Regras da empresa, mantidas pelo administrador.',
    id: 'policy',
    label: 'Políticas',
    limit: 600,
    readOnly: true,
    updatedAt: '2026-09-02',
    updatedBy: 'Camila Prado',
    value:
      'Não pedir senha, número de cartão ou documento por mensagem.\nEncaminhar reclamações sobre cobrança ao financeiro no mesmo dia.\nNão comentar sobre outros clientes.',
  },
]

export const newMemoryText: MemoryText = {
  description: 'Um texto que o agente leva para toda conversa.',
  id: 'new',
  label: 'Novo bloco',
  limit: 500,
  value: '',
}

export const overLimitText = 'O texto passou do limite. Encurte para salvar.'
