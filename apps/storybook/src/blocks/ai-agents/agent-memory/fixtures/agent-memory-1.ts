interface SavedMemory {
  id: string
  savedAt: string
  source?: string
  text: string
}

export const savedMemories: SavedMemory[] = [
  {
    id: 'reply-tone',
    savedAt: '2026-12-22',
    source: 'Conversa com Marina Duarte',
    text: 'Marina prefere respostas curtas, com o próximo passo na primeira linha.',
  },
  {
    id: 'bakery-payment',
    savedAt: '2026-12-18',
    source: 'Renovação da Padaria Aurora',
    text: 'A Padaria Aurora paga sempre no dia 10 e pede o boleto com cinco dias de antecedência.',
  },
  {
    id: 'discount',
    savedAt: '2026-12-11',
    source: 'Conversa com Rafael Nunes',
    text: 'Desconto acima de 15% só sai com a aprovação do Rafael.',
  },
  {
    id: 'clinic-contact',
    savedAt: '2026-11-27',
    source: 'Implantação da Clínica Vida Plena',
    text: 'Na Clínica Vida Plena, quem decide sobre contrato é a Dra. Helena; a recepção só marca horários.',
  },
  {
    id: 'report-day',
    savedAt: '2026-11-14',
    source: 'Reunião comercial de novembro',
    text: 'O relatório de vendas é enviado toda segunda-feira, antes das 9h.',
  },
  {
    id: 'proposal-format',
    savedAt: '2026-10-30',
    source: 'Proposta do Studio Lume',
    text: 'As propostas saem em PDF, com validade de 15 dias e valores sem centavos.',
  },
]

export const addedMemory: SavedMemory = {
  id: 'holiday-hours',
  savedAt: '2026-12-31',
  text: 'Em janeiro, o suporte atende das 9h às 17h.',
}
