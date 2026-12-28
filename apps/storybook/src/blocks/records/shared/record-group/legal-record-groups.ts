import type { RecordSingleLegal1Props } from '@tc96/blocks/records/record-single-legal/record-single-legal-1'
import { money } from '../record-single/record-single-data.ts'

export const legalRecordGroups = {
  documents: [
    {
      id: 'defense',
      text: '26/10/2026',
      title: 'Contestação do banco.pdf',
    },
    { id: 'petition', text: '10/09/2026', title: 'Petição inicial.pdf' },
    {
      id: 'receipt',
      text: '10/09/2026',
      title: 'Comprovante das custas.pdf',
    },
    { id: 'card', text: '08/09/2026', title: 'Contrato do cartão.pdf' },
    { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
  ],
  lawsuit: {
    actionClass: 'Procedimento comum cível',
    claimAmount: 2840000,
    court: 'TJSP',
    division: '3ª Vara Cível',
    instance: 'first',
    justice: 'state',
    number: '9990002-37.2026.8.26.9999',
    subject: 'Dano moral',
    venue: 'Santo Amaro',
  },
  money: { ...money, expenses: 53100, refundable: 10500 },
  parties: [
    {
      badge: { label: 'Cliente' },
      id: 'helena',
      text: 'Autora',
      title: 'Helena Siqueira',
    },
    {
      icon: 'company',
      id: 'bank',
      text: 'Réu',
      title: 'Banco Exemplo S.A.',
    },
    {
      icon: 'lawyer',
      id: 'rui',
      text: 'Advogado do réu',
      title: 'Rui Tavares',
    },
    {
      icon: 'appeal',
      id: 'appeal',
      text: '2º grau',
      title: 'Agravo de instrumento',
    },
  ],
  record: {
    createdAt: '2026-09-10T17:00:00.000Z',
    updatedAt: '2026-11-17T18:20:00.000Z',
  },
} satisfies RecordSingleLegal1Props['groups']
