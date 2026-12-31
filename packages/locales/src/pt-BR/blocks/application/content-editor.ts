import type { ContentEditor1Labels } from '@tc96/blocks/application/content-editor/content-editor-1/types'
import type { ContentEditor2Labels } from '@tc96/blocks/application/content-editor/content-editor-2/types'
import type { ContentEditor3Labels } from '@tc96/blocks/application/content-editor/content-editor-3/types'
import type { ContentEditor4Labels } from '@tc96/blocks/application/content-editor/content-editor-4/types'
import { vocabulary } from '../../vocabulary'
import type { ContentEditor5Labels } from '@tc96/blocks/application/content-editor/content-editor-5/types'

export const contentEditor1Labels: ContentEditor1Labels = {
  align: {
    center: 'Centralizar',
    justify: 'Justificar',
    left: 'Alinhar à esquerda',
    right: 'Alinhar à direita',
  },
  blockType: 'Tipo de bloco',
  blocks: {
    h1: 'Título 1',
    h2: 'Título 2',
    h3: 'Título 3',
    paragraph: 'Texto',
  },
  bulletList: 'Lista com marcadores',
  characters: (count) => `${count} ${count === 1 ? 'caractere' : 'caracteres'}`,
  clear: {
    cancel: 'Cancelar',
    confirm: 'Limpar documento',
    description:
      'Todo o conteúdo será removido. Você poderá restaurá-lo logo depois.',
    done: 'Documento limpo',
    restore: 'Restaurar documento',
    title: 'Limpar o documento?',
  },
  codeBlock: 'Bloco de código',
  copy: {
    html: 'Copiar como HTML',
    htmlDone: 'Documento copiado como HTML',
    text: 'Copiar como texto',
    textDone: 'Documento copiado como texto',
  },
  divider: 'Divisor',
  document: 'Conteúdo do documento',
  editMode: 'Editar',
  emptyTitle: 'Documento sem título',
  history: { redo: 'Refazer', undo: 'Desfazer' },
  link: {
    apply: 'Aplicar',
    button: 'Link',
    remove: 'Remover',
    url: 'Endereço do link',
  },
  marks: {
    bold: 'Negrito',
    code: 'Código',
    highlight: 'Destaque',
    italic: 'Itálico',
    strikethrough: 'Tachado',
    underline: 'Sublinhado',
  },
  notifications: 'Notificações',
  numberedList: 'Lista numerada',
  placeholder: 'Comece a escrever o documento',
  quote: 'Citação',
  readingTime: (minutes) => `${minutes} min de leitura`,
  saveState: { saved: 'Salvo', unsaved: 'Alterações não salvas' },
  shortcuts: {
    markdownRules: [
      { id: 'h1', label: 'Título 1', syntax: '#' },
      { id: 'h2', label: 'Título 2', syntax: '##' },
      { id: 'h3', label: 'Título 3', syntax: '###' },
      { id: 'quote', label: 'Citação', syntax: '>' },
      { id: 'bullet', label: 'Lista com marcadores', syntax: '-' },
      { id: 'numbered', label: 'Lista numerada', syntax: '1.' },
    ],
    markdownTitle: 'Markdown no início da linha, seguido de Espaço',
    shortcutList: [
      { id: 'bold', keys: ['Ctrl', 'B'], label: 'Negrito' },
      { id: 'italic', keys: ['Ctrl', 'I'], label: 'Itálico' },
      { id: 'underline', keys: ['Ctrl', 'U'], label: 'Sublinhado' },
      { id: 'strike', keys: ['Ctrl', 'Shift', 'X'], label: 'Tachado' },
      { id: 'code', keys: ['Ctrl', 'E'], label: 'Código' },
      { id: 'highlight', keys: ['Ctrl', 'Shift', 'H'], label: 'Destaque' },
      { id: 'undo', keys: ['Ctrl', 'Z'], label: 'Desfazer' },
      { id: 'redo', keys: ['Ctrl', 'Shift', 'Z'], label: 'Refazer' },
    ],
    spaceKey: 'Espaço',
    shortcutsTitle: 'Teclado',
    title: 'Atalhos de escrita',
    trigger: 'Atalhos',
  },
  taskList: 'Lista de tarefas',
  titleLabel: 'Título do documento',
  toolbar: 'Formatação do documento',
  viewMode: 'Somente leitura',
  words: (count) => `${count} ${count === 1 ? 'palavra' : 'palavras'}`,
}

export const contentEditor2Labels: ContentEditor2Labels = {
  blockKinds: {
    blockquote: 'Citação',
    callout: 'Destaque',
    code: 'Bloco de código',
    h2: 'Título de seção',
    h3: 'Subtítulo',
    ol: 'Lista numerada',
    p: 'Texto',
    todo: 'Lista de tarefas',
    ul: 'Lista com marcadores',
  },
  editor: 'Conteúdo da página',
  fullWidth: 'Largura total',
  locked: 'Página bloqueada',
  lockPage: 'Bloquear página',
  mention: 'Pessoas',
  mentionEmpty: 'Ninguém com esse nome',
  outline: 'Índice da página',
  outlineEmpty: 'Adicione títulos para montar o índice.',
  outlineTrigger: 'Abrir índice da página',
  placeholder: "Digite '/' para blocos ou '@' para mencionar alguém",
  saved: 'Salvo',
  saving: 'Salvando...',
  slashMenu: 'Blocos',
  slashMenuEmpty: 'Nenhum bloco com esse nome',
  smallText: 'Texto pequeno',
  tableAddColumn: 'Adicionar coluna',
  tableAddRow: 'Adicionar linha',
  tableBar: 'Ações da tabela',
  tableHeader: 'Linha de cabeçalho',
  tableRemove: 'Excluir tabela',
  tableRemoveCancel: 'Cancelar',
  tableRemoveColumn: 'Excluir coluna',
  tableRemoveConfirm: 'Excluir tabela',
  tableRemoveDescription: 'Todo o conteúdo da tabela será removido da página.',
  tableRemoveRow: 'Excluir linha',
  tableRemoveTitle: 'Excluir esta tabela?',
}

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

export const contentEditor3Labels: ContentEditor3Labels = {
  acceptAll: 'Aceitar tudo',
  blocks: {
    blockquote: 'Citação',
    h2: 'Título de cláusula',
    h3: 'Subtítulo',
    ol: 'Lista numerada',
    ul: 'Lista com marcadores',
  },
  cancel: 'Cancelar',
  closeReview: 'Fechar revisão',
  confirmAcceptAll: 'Aceitar todas',
  confirmAcceptAllDescription: (count) =>
    `${plural(count, 'alteração entra', 'alterações entram')} no texto final. Você ainda pode desfazer.`,
  confirmAcceptAllTitle: 'Aceitar todas as alterações?',
  confirmRejectAll: 'Rejeitar todas',
  confirmRejectAllDescription: (count) =>
    `${plural(count, 'alteração é descartada', 'alterações são descartadas')} e o texto volta ao original. Você ainda pode desfazer.`,
  confirmRejectAllTitle: 'Rejeitar todas as alterações?',
  count: (count) => plural(count, 'alteração', 'alterações'),
  document: 'Contrato de prestação de serviços',
  exportFinal: 'Copiar texto final',
  exportHtml: 'Copiar redline em HTML',
  exportOriginal: 'Copiar texto original',
  formatting: 'Formatação do contrato',
  next: 'Próxima alteração',
  openReview: 'Revisar alterações',
  placeholder: "Digite '/' para blocos",
  previous: 'Alteração anterior',
  rejectAll: 'Rejeitar tudo',
  review: {
    accept: 'Aceitar',
    acceptChange: (change) =>
      `Aceitar alteração de ${change.author.name}: ${change.after || change.before}`,
    empty: 'Nenhuma alteração para revisar.',
    kind: { delete: 'Exclusão', insert: 'Inserção', replace: 'Substituição' },
    list: 'Alterações do contrato',
    now: 'Depois',
    reject: 'Rejeitar',
    rejectChange: (change) =>
      `Rejeitar alteração de ${change.author.name}: ${change.after || change.before}`,
    was: 'Antes',
  },
  reviewDescription: 'Aceite ou rejeite cada alteração proposta ao contrato.',
  reviewTitle: 'Revisão',
  slashMenu: 'Blocos',
  slashMenuEmpty: 'Nenhum bloco com esse nome',
  viewAll: 'Todas as marcações',
  viewFinal: 'Final',
  viewOriginal: 'Original',
  views: 'Versão exibida',
}

export const contentEditor4Labels: ContentEditor4Labels = {
  blocks: {
    blockquote: 'Citação',
    h2: 'Título de seção',
    h3: 'Subtítulo',
  },
  comments: {
    cancel: 'Cancelar',
    composer: 'Escreva um comentário',
    empty: 'Selecione um trecho do texto para abrir uma conversa.',
    list: 'Conversas',
    new: 'Comentar',
    newThread: 'Nova conversa',
    open: 'Aberta',
    openThread: (quote) => `Abrir conversa sobre "${quote}"`,
    reopen: 'Reabrir',
    reopened: 'Conversa reaberta',
    replies: (count) => (count === 1 ? '1 mensagem' : `${count} mensagens`),
    reply: 'Responder',
    replyComposer: 'Escreva uma resposta',
    resolve: 'Resolver',
    resolved: 'Conversa resolvida',
    resolvedBadge: 'Resolvida',
    send: 'Enviar',
    showResolved: 'Mostrar resolvidas',
    thread: 'Conversa',
    unanchored: 'O trecho comentado foi removido',
    undo: 'Desfazer resolução',
  },
  editor: 'Especificação do produto',
  online: {
    label: 'Online',
    merged: (names) =>
      `As edições de ${names.join(', ')} foram mescladas ao documento.`,
    offline: (queued) =>
      queued === 0
        ? 'Você está offline. As suas edições ficam na fila até voltar.'
        : `Você está offline. ${queued} ${queued === 1 ? 'edição aguarda' : 'edições aguardam'} na fila.`,
    synced: 'Sincronizado. Nenhuma edição de outras pessoas chegou.',
  },
  presence: {
    follow: (name) => `Seguir o cursor de ${name}`,
    following: (name) => `Seguindo ${name}`,
    group: 'Pessoas neste documento',
    person: (name, status) => `${name}, ${status}`,
    status: {
      editing: 'Editando',
      idle: 'Ausente',
      viewing: 'Visualizando',
    },
    stopFollowing: 'Parar de seguir',
    summary: ({ editing, idle, viewing }) =>
      [
        editing > 0 ? `${editing} editando` : null,
        viewing > 0 ? `${viewing} visualizando` : null,
        idle > 0 ? `${idle} ausente${idle === 1 ? '' : 's'}` : null,
      ]
        .filter(Boolean)
        .join(', '),
    you: 'Você',
  },
  placeholder: "Digite '/' para blocos",
  slashMenu: 'Blocos',
  slashMenuEmpty: 'Nenhum bloco com esse nome',
  title: 'Especificação em tempo real',
  tools: {
    blockType: 'Tipo de bloco',
    bulletList: 'Lista com marcadores',
    comment: 'Comentar trecho',
    format: 'Formatação do documento',
    numberedList: 'Lista numerada',
    paragraph: 'Texto',
  },
}

export const contentEditor5Labels: ContentEditor5Labels = {
  acceptAll: 'Aceitar tudo',
  assistant: 'Assistente',
  bubble: 'Ações para o trecho selecionado',
  bubbleAsk: 'Pedir ao assistente',
  bubbleSpelling: 'Corrigir ortografia',
  bubbleSummary: 'Resumir',
  clearPassage: 'Remover trecho selecionado',
  collapse: 'Recolher assistente',
  conversation: 'Conversa com o assistente',
  dock: 'Assistente de escrita',
  document: 'Plano de lançamento',
  done: (edits, findings) =>
    findings > 0
      ? `Pronto: ${plural(findings, 'achado', 'achados')}, nenhuma alteração no texto.`
      : edits > 0
        ? `Pronto: ${plural(edits, 'sugestão escrita', 'sugestões escritas')} no texto.`
        : 'Pronto: não havia nada para sugerir.',
  emptyDescription:
    'Escolha uma tarefa ou digite / no campo abaixo. As alterações entram no texto como sugestões para você aceitar ou rejeitar.',
  emptyTitle: 'Como posso ajudar no plano?',
  failed: 'A tarefa falhou. Nada foi alterado além das sugestões já escritas.',
  fallback: (request) =>
    `Não entendi “${request}”. Experimente uma destas tarefas:`,
  findingKinds: {
    owner: vocabulary.property.owner,
    question: 'Pergunta',
    tbd: 'A definir',
  },
  findings: 'Achados',
  findingsEmpty: 'Nada encontrado no texto.',
  goTo: 'Ir para o trecho',
  goToFinding: (finding) => `Ir para o trecho: ${finding.text}`,
  jump: 'Ir para a mais recente',
  next: 'Próxima sugestão',
  passage: (text) => `Trecho: ${text}`,
  pending: (count) =>
    plural(count, 'sugestão para revisar', 'sugestões para revisar'),
  position: (current, total) => `${current} de ${total}`,
  previous: 'Sugestão anterior',
  rejectAll: 'Rejeitar tudo',
  request: 'Peça algo ao assistente',
  requestPlaceholder: 'Peça algo, por exemplo “enxugue o texto”',
  review: {
    accept: 'Aceitar',
    acceptChange: (change) =>
      `Aceitar sugestão de ${change.author.name}: ${change.after || change.before}`,
    empty: 'Nenhuma sugestão para revisar.',
    kind: { delete: 'Exclusão', insert: 'Inserção', replace: 'Substituição' },
    list: 'Sugestões do assistente',
    now: 'Depois',
    reject: 'Rejeitar',
    rejectChange: (change) =>
      `Rejeitar sugestão de ${change.author.name}: ${change.after || change.before}`,
    was: 'Antes',
  },
  reviewTitle: 'Revisão das sugestões',
  running: (task) => `Trabalhando: ${task}`,
  send: 'Enviar pedido',
  steps: 'Etapas da tarefa',
  stop: 'Parar',
  stopped: (edits) =>
    `Interrompido: ${plural(edits, 'sugestão mantida', 'sugestões mantidas')} no texto.`,
  tasks: {
    checklist: 'Adicionar checklist',
    owners: 'Listar responsáveis',
    questions: 'Listar perguntas em aberto',
    spelling: 'Corrigir ortografia',
    summary: 'Escrever resumo',
    tighten: 'Enxugar o texto',
  },
  taskMenu: 'Escolher uma tarefa',
  tasksGroup: 'Tarefas do assistente',
  typing: 'O assistente está trabalhando',
  undo: 'Desfazer última decisão',
}
