import type {
  CrmContactsRecord,
  CrmContactsStage,
} from '@tc96/blocks/data/crm/crm-1'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import { companies, owners, people, tags } from './crm.ts'

export const contactStages: CrmContactsStage[] = [
  { id: 'lead', label: 'Lead', category: 'backlog' },
  { id: 'negociacao', label: 'Em negociação', category: 'in-progress' },
  { id: 'cliente', label: 'Cliente', category: 'done' },
  { id: 'inativo', label: 'Inativo', category: 'canceled' },
]

export const contactOwners = owners.map((owner) => ({
  ...owner,
  imageUrl: avatarUrl(owner.label),
}))

// The stage already says who is a client.
export const contactTags = tags.filter((tag) => tag.id !== 'cliente')

const stageOf: Readonly<Record<string, string>> = {
  'company-201': 'cliente',
  'company-202': 'cliente',
  'company-203': 'lead',
  'company-204': 'lead',
  'company-205': 'inativo',
  'company-206': 'cliente',
  'company-207': 'negociacao',
  'company-208': 'inativo',
  'company-209': 'cliente',
  'company-210': 'negociacao',
  'company-211': 'inativo',
  'company-212': 'cliente',
  'person-101': 'cliente',
  'person-102': 'cliente',
  'person-103': 'lead',
  'person-104': 'negociacao',
  'person-105': 'inativo',
  'person-106': 'cliente',
  'person-107': 'negociacao',
  'person-108': 'lead',
  'person-109': 'cliente',
  'person-110': 'inativo',
  'person-111': 'negociacao',
  'person-112': 'inativo',
}

const companyEmails: Readonly<Record<string, string>> = {
  'company-201': 'compras@moinhosantaclara.com.br',
  'company-202': 'comercial@transvale.com.br',
  'company-203': 'contato@clinicavidaplena.com.br',
  'company-205': 'financeiro@alicerce.com.br',
  'company-206': 'contato@campoverde.agr.br',
  'company-207': 'parcerias@nuvemazul.com.br',
  'company-208': 'secretaria@colegiohorizonte.com.br',
  'company-209': 'atendimento@creditoserra.coop.br',
  'company-210': 'contato@martinscontabil.com.br',
  'company-211': 'gabinete@valealegre.gov.br',
  'company-212': 'propostas@limpabem.com.br',
}

const summaryOf: Readonly<Record<string, string>> = {
  'company-201':
    'Moinho com três unidades. Compra o plano anual e quer incluir a filial de Campinas na renovação.',
  'company-202':
    'Transportadora com frota própria. Usa o módulo financeiro e avalia ampliar as licenças.',
  'company-203':
    'Clínica com quatro médicos. Pediu uma demonstração da agenda e do prontuário.',
  'company-204':
    'Padaria de bairro indicada por um cliente. Quer trocar as planilhas por um sistema simples.',
  'company-205':
    'Encerrou o contrato por falta de pagamento. O acordo está com o financeiro.',
  'company-206':
    'Produtora de grãos. Usa o controle de estoque nas duas fazendas.',
  'company-207':
    'Empresa de software que quer revender o produto. Falta acertar a comissão.',
  'company-208':
    'Colégio com 600 alunos. Parou a negociação até o próximo ano letivo.',
  'company-209':
    'Cooperativa com nove agências. Renovou o suporte dedicado por mais dois anos.',
  'company-210':
    'Escritório com 80 clientes. Compara a proposta com a de outro fornecedor.',
  'company-211': 'Prefeitura que consultou preços. A licitação foi cancelada.',
  'company-212':
    'Prestadora de limpeza com 120 funcionários. Usa a folha e o controle de ponto.',
  'person-101':
    'Arquiteta com escritório próprio. Contratou o plano completo e indica novos clientes.',
  'person-102':
    'Consultor financeiro. Usa o plano individual e pediu a integração com o banco.',
  'person-103':
    'Designer autônoma que chegou por indicação. Quer organizar propostas e recebimentos.',
  'person-104':
    'Dono de duas lojas de móveis. Pediu desconto para fechar as duas no mesmo contrato.',
  'person-105':
    'Saiu depois de três faturas em aberto. Só volta com o pagamento em dia.',
  'person-106':
    'Gerente de compras. Renovou o contrato e quer treinar a equipe nova.',
  'person-107':
    'Advogada que atende sozinha. Testa o sistema e decide até o fim do mês.',
  'person-108':
    'Personal trainer indicado por um amigo. Ainda não respondeu ao primeiro contato.',
  'person-109':
    'Médica e sócia de uma clínica. Usa a agenda e quer ligar o lembrete por mensagem.',
  'person-110': 'Pediu informações e não voltou a responder.',
  'person-111':
    'Fotógrafa de eventos. Quer o plano anual com pagamento em doze vezes.',
  'person-112': 'Trocou de empresa e deixou de cuidar do contrato.',
}

const withoutClientTag = (tagIds: readonly string[]) =>
  tagIds.filter((id) => id !== 'cliente')

/** Fills a masked document with made-up digits, so a copy takes a whole number. */
const documentOf = (masked: string | null, id: string) =>
  masked?.replace(/•/g, (_, index: number) =>
    String((Number(id.slice(-3)) * 7 + index * index * 3 + index) % 10),
  ) ?? null

const cardOf = (id: string) => {
  const number = Number(id.slice(-3))
  return {
    ownerId: contactOwners[number % contactOwners.length]?.id ?? null,
    relatedCounts: {
      comment: number % 5,
      document: number % 3,
      task: number % 4,
    },
  }
}

export const contacts: CrmContactsRecord[] = [
  ...people.map((person) => ({
    ...person,
    ...cardOf(person.id),
    document: documentOf(person.document, person.id),
    kind: 'person' as const,
    stageId: stageOf[person.id] ?? null,
    summary: summaryOf[person.id] ?? null,
    tagIds: withoutClientTag(person.tagIds),
  })),
  ...companies.map((company) => ({
    ...company,
    ...cardOf(company.id),
    document: documentOf(company.document, company.id),
    email: companyEmails[company.id] ?? null,
    kind: 'company' as const,
    stageId: stageOf[company.id] ?? null,
    summary: summaryOf[company.id] ?? null,
    tagIds: withoutClientTag(company.tagIds),
  })),
].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

export function contactCountsOf(records: readonly CrmContactsRecord[]) {
  const listed = records.filter((contact) => !contact.archived)
  const people = listed.filter((contact) => contact.kind === 'person').length
  return { all: listed.length, companies: listed.length - people, people }
}

const leadOfStage: Readonly<Record<string, string>> = {
  cliente: 'won',
  inativo: 'lost',
}

export const contactLead = ({ stageId }: CrmContactsRecord) =>
  leadOfStage[stageId ?? ''] ?? 'open'
