import { ConfettiIcon, StorefrontIcon, TShirtIcon } from '@phosphor-icons/react'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const request = {
  description:
    'Descreva em uma frase. O Orbit monta as tarefas, os prazos e quem faz o quê.',
  placeholder:
    'Ex.: levar a coleção de primavera às três lojas até 20 de março',
  promise: 'Você vê o projeto pronto antes de criar conta.',
  title: 'O que o seu time precisa entregar?',
}

const person = (name: string) => ({ imageUrl: avatarUrl(name), name })

const lia = person('Lia Moraes')
const rafael = person('Rafael Antunes')
const joana = person('Joana Prado')
const tomas = person('Tomás Siqueira')

/** Each example with the project it makes; a request typed by hand shows the first. */
export const examples = [
  {
    icon: TShirtIcon,
    id: 'colecao',
    label: 'Lançar uma coleção',
    prompt:
      'Levar a coleção de primavera às três lojas até 20 de março, com fotos e site',
    project: {
      title: 'Coleção de primavera nas lojas',
      tasks: [
        {
          assignee: rafael,
          dueAt: '2027-01-22T12:00:00-03:00',
          id: 'pecas',
          title: 'Fechar as peças e os preços',
        },
        {
          assignee: joana,
          dueAt: '2027-02-05T12:00:00-03:00',
          id: 'fotos',
          title: 'Fotografar a coleção',
        },
        {
          assignee: lia,
          dueAt: '2027-02-26T12:00:00-03:00',
          id: 'site',
          title: 'Publicar as páginas no site',
        },
        {
          assignee: tomas,
          dueAt: '2027-03-12T12:00:00-03:00',
          id: 'vitrine',
          title: 'Montar a vitrine das três lojas',
        },
        {
          assignee: lia,
          dueAt: '2027-03-20T12:00:00-03:00',
          id: 'abertura',
          title: 'Abrir as lojas com a coleção',
        },
      ],
    },
  },
  {
    icon: StorefrontIcon,
    id: 'reforma',
    label: 'Reformar a loja',
    prompt:
      'Reformar a loja do centro até o fim de abril, sem fechar aos sábados',
    project: {
      title: 'Reforma da loja do centro',
      tasks: [
        {
          assignee: tomas,
          dueAt: '2027-02-05T12:00:00-03:00',
          id: 'planta',
          title: 'Aprovar a planta e o orçamento',
        },
        {
          assignee: rafael,
          dueAt: '2027-02-19T12:00:00-03:00',
          id: 'obra',
          title: 'Contratar a equipe da obra',
        },
        {
          assignee: tomas,
          dueAt: '2027-04-09T12:00:00-03:00',
          id: 'piso',
          title: 'Trocar o piso em dias de semana',
        },
        {
          assignee: lia,
          dueAt: '2027-04-30T12:00:00-03:00',
          id: 'reabertura',
          title: 'Reabrir a loja inteira',
        },
      ],
    },
  },
  {
    icon: ConfettiIcon,
    id: 'evento',
    label: 'Organizar um evento',
    prompt: 'Organizar um café da manhã para 40 clientes em maio',
    project: {
      title: 'Café da manhã com clientes',
      tasks: [
        {
          assignee: lia,
          dueAt: '2027-03-26T12:00:00-03:00',
          id: 'lista',
          title: 'Fechar a lista de convidados',
        },
        {
          assignee: joana,
          dueAt: '2027-04-09T12:00:00-03:00',
          id: 'convites',
          title: 'Enviar os convites',
        },
        {
          assignee: tomas,
          dueAt: '2027-04-23T12:00:00-03:00',
          id: 'buffet',
          title: 'Escolher o cardápio',
        },
        {
          assignee: lia,
          dueAt: '2027-05-14T12:00:00-03:00',
          id: 'dia',
          title: 'Receber os clientes',
        },
      ],
    },
  },
]
