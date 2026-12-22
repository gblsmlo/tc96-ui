import { propertyLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogLegal1Labels } from './types'

export const defaultRecordDialogLegal1Labels: RecordDialogLegal1Labels = {
  back: 'Voltar',
  cancel: 'Cancelar',
  creatable: {
    create: (value) => `Adicionar "${value}"`,
    createEmpty: 'Digite para adicionar',
    empty: 'Nenhum resultado.',
    search: 'Buscar ou adicionar',
  },
  failed: 'Não foi possível salvar.',
  fields: {
    action: { fallback: 'Adicionar ação', label: 'Ação' },
    client: { fallback: 'Escolher contato', label: 'Cliente' },
    contract: { fallback: 'Vincular contrato', label: 'Contrato' },
    description: {
      fallback: 'Adicione uma descrição',
      label: 'Descrição',
    },
    division: { fallback: 'Adicionar vara', label: 'Vara' },
    instance: { fallback: 'Escolher instância', label: 'Instância' },
    monitor: { fallback: '', label: 'Monitorar no tribunal' },
    number: { fallback: 'Adicionar número', label: 'Número' },
    owner: { fallback: 'Escolher responsável', label: propertyLabels.owner },
    phase: { fallback: 'Escolher fase', label: 'Fase' },
    pole: { fallback: 'Escolher polo', label: 'Polo' },
    subject: { fallback: 'Adicionar objeto', label: 'Objeto' },
    title: { fallback: 'Título', label: 'Título' },
    tribunal: { fallback: 'Adicionar tribunal', label: 'Tribunal' },
    venue: { fallback: 'Adicionar foro', label: 'Foro' },
  },
  forms: {
    lawsuit: {
      createTitle: 'Novo processo',
      editTitle: 'Editar processo',
      saving: 'Criando',
      submit: 'Criar processo',
      submitEdit: 'Salvar',
      titleAncestor: 'Processos',
    },
    matter: {
      createTitle: 'Novo caso',
      editTitle: 'Editar caso',
      saving: 'Criando',
      submit: 'Criar caso',
      submitEdit: 'Salvar',
      titleAncestor: 'Casos',
    },
    number: {
      createTitle: 'Novo processo',
      editTitle: 'Editar processo',
      saving: 'Criando',
      submit: 'Criar processo',
      submitEdit: 'Salvar',
      titleAncestor: 'Processos',
    },
    oab: {
      createTitle: 'Buscar por OAB',
      editTitle: 'Buscar por OAB',
      saving: 'Importando',
      submit: 'Importar selecionados',
      submitEdit: 'Importar selecionados',
      titleAncestor: 'Novo processo',
    },
    origin: {
      createTitle: 'Novo processo',
      editTitle: 'Novo processo',
      saving: 'Buscando',
      submit: 'Continuar',
      submitEdit: 'Continuar',
      titleAncestor: 'Processos',
    },
  },
  instances: {
    first: '1º grau',
    other: 'Outra',
    second: '2º grau',
    stf: 'STF',
    superior: 'Tribunal superior',
  },
  monitorHint: 'Informe um número válido para monitorar.',
  oab: {
    button: 'Buscar',
    close: 'Fechar',
    columns: {
      class: 'Classe',
      court: 'Tribunal',
      lastPublication: 'Última publicação',
      number: 'Número',
      organ: 'Órgão',
      publications: 'Publicações',
      state: 'Situação',
    },
    empty: 'Nenhum processo com publicação no DJEN para esta OAB.',
    error: 'Não foi possível buscar agora. Tente de novo.',
    heading: (oab, when, lawyer) =>
      lawyer
        ? `Resultado de ${lawyer}, OAB ${oab}, em ${when}`
        : `Resultado da OAB ${oab} de ${when}`,
    import: 'Importar selecionados',
    importing: 'Importando',
    loading: 'Buscando publicações no DJEN…',
    lawyerOab: (number, uf) => `OAB ${number}/${uf}`,
    lawyersSubtitle:
      'Vamos trazer os processos da OAB dele com ao menos uma publicação no DJEN.',
    lawyersTitle: 'Escolha o advogado',
    noLawyers: 'Nenhum advogado com OAB cadastrada.',
    partial: 'Resultado parcial: as 2.000 publicações mais recentes.',
    searching: 'Buscando',
    select: (number) => `Selecionar ${number}`,
    selectColumn: 'Seleção',
    states: {
      existing: 'Já existia',
      failed: 'A importação falhou. Tente de novo.',
      imported: 'Importado',
      none: '—',
      queued: 'Na fila',
      workspace: 'Já no workspace',
    },
  },
  origin: {
    continue: 'Continuar',
    help: 'Buscamos os dados no DJEN, no DataJud e no tribunal.',
    numberLabel: 'Número do processo',
    numberPlaceholder: '0000000-00.0000.0.00.0000',
    open: 'Abrir processo',
    options: {
      manual: {
        description: 'Sem buscar no tribunal.',
        title: 'Preencher à mão',
      },
      matter: {
        description: 'Cria um caso, sem número.',
        title: 'Ainda não foi distribuído',
      },
      oab: {
        description: 'Importa vários processos de uma vez.',
        title: 'Buscar pela OAB',
      },
    },
  },
  parties: {
    heading: 'Partes do DJEN',
    lawyer: (name, number, uf) => `${name} (OAB ${number}/${uf})`,
    newPerson: 'Nova pessoa',
    poleLabel: 'Polo',
    remove: 'Remover',
    roleLabel: 'Papel',
    roles: { client: 'Cliente', opposing: 'Parte contrária' },
  },
  partyPoles: {
    defendant: 'Polo passivo',
    plaintiff: 'Polo ativo',
    third_party: 'Terceiro',
  },
  poles: { defendant: 'Réu', plaintiff: 'Autor' },
  sections: {
    lawsuit: {
      description: 'Número, ação e onde o processo corre.',
      title: 'Processo',
    },
    matter: {
      description: 'Contrato, responsável e fase do caso.',
      title: 'Caso',
    },
    office: {
      description: 'Quem acompanha o processo no escritório.',
      title: 'Escritório',
    },
    party: {
      description: 'Quem participa do processo e em qual polo.',
      title: 'Partes',
    },
  },
  sources: {
    failed: (source) =>
      `${source} não respondeu. Preencha à mão ou tente de novo.`,
    heading: 'Fontes da consulta',
    names: { datajud: 'DataJud', djen: 'DJEN', tribunal: 'Tribunal' },
    states: { done: statusLabels.done, searching: 'Buscando…' },
  },
  statusDone: 'Concluída',
  statusPending: 'Pendente',
  statusProgress: 'Em andamento',
}

export function resolveRecordDialogLegal1Labels(
  labels: Partial<RecordDialogLegal1Labels> | undefined,
): RecordDialogLegal1Labels {
  const base = defaultRecordDialogLegal1Labels
  return {
    ...base,
    ...labels,
    creatable: { ...base.creatable, ...labels?.creatable },
    fields: { ...base.fields, ...labels?.fields },
    forms: { ...base.forms, ...labels?.forms },
    instances: { ...base.instances, ...labels?.instances },
    oab: {
      ...base.oab,
      ...labels?.oab,
      columns: { ...base.oab.columns, ...labels?.oab?.columns },
      states: { ...base.oab.states, ...labels?.oab?.states },
    },
    origin: {
      ...base.origin,
      ...labels?.origin,
      options: { ...base.origin.options, ...labels?.origin?.options },
    },
    parties: {
      ...base.parties,
      ...labels?.parties,
      roles: { ...base.parties.roles, ...labels?.parties?.roles },
    },
    partyPoles: { ...base.partyPoles, ...labels?.partyPoles },
    poles: { ...base.poles, ...labels?.poles },
    sections: { ...base.sections, ...labels?.sections },
    sources: {
      ...base.sources,
      ...labels?.sources,
      names: { ...base.sources.names, ...labels?.sources?.names },
      states: { ...base.sources.states, ...labels?.sources?.states },
    },
  }
}
