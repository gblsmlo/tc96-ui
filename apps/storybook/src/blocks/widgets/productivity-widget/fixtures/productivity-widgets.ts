import type { WidgetAction, WidgetStat } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const agendaDay = new Date(2026, 3, 15)

export const agendaEvents = [
  {
    color: 'var(--chart-1)',
    date: new Date(2026, 3, 15),
    id: 'gym',
    time: '09:30 – 10:30',
    title: 'Academia',
  },
  {
    color: 'var(--chart-2)',
    date: new Date(2026, 3, 15),
    id: 'yoga',
    time: '17:30 – 18:30',
    title: 'Aula de ioga',
  },
  {
    color: 'var(--chart-3)',
    date: new Date(2026, 3, 17),
    id: 'review',
    time: '10:00 – 11:00',
    title: 'Revisão de design',
  },
]

export const project = {
  end: '25 mai.',
  otherPeople: { count: 1, names: 'João Lima' },
  people: [
    {
      avatarUrl: avatarUrl('Ana Martins'),
      id: 'ana',
      initials: 'AM',
      name: 'Ana Martins',
    },
    {
      avatarUrl: avatarUrl('Gabriel Melo'),
      id: 'gabriel',
      initials: 'GM',
      name: 'Gabriel Melo',
    },
    {
      avatarUrl: avatarUrl('Marina Souza'),
      id: 'marina',
      initials: 'MS',
      name: 'Marina Souza',
    },
  ],
  progress: 50,
  start: '10 mai.',
  subtasks: [
    { done: true, id: 'interview', label: 'Entrevista com usuários' },
    { done: true, id: 'map', label: 'Arquitetura da informação' },
    { done: false, id: 'wireframe', label: 'Wireframe' },
    { done: false, id: 'visual', label: 'Design visual' },
  ],
  tags: ['Design', 'Site'],
}

export const taskMonths = [
  { label: 'jan.', value: 64 },
  { label: 'fev.', value: 92 },
  { label: 'mar.', value: 71 },
]

export const taskStats: WidgetStat[] = [
  { id: 'finished', label: 'Concluídas', value: 227 },
  { id: 'reviewed', label: 'Revisadas', value: 152 },
  { id: 'late', label: 'Atrasadas', value: 18 },
]

export const upcomingEvent = {
  end: { left: '80%', time: '15:00' },
  link: {
    href: 'https://meet.example.com/product-team',
    text: 'meet.example.com/product-team',
  },
  start: { left: '20%', time: '13:30' },
  ticks: ['20%', '40%', '60%', '80%'],
  width: '60%',
  window: { end: '15:30', start: '13:00' },
}

export const clocks = [
  {
    hour: '22:11',
    id: 'paris',
    label: 'Paris',
    seconds: ':20',
    weather: '22°C',
  },
  {
    hour: '21:11',
    id: 'london',
    label: 'Londres',
    seconds: ':20',
    weather: '20°C',
  },
]

export const meeting = {
  description:
    'Planejamento da sprint para destravar pendências, distribuir tarefas e refinar as entregas da próxima fase.',
  duration: '30 min',
  otherPeople: { count: 3, names: 'Diego Reis, Elisa Prado, Fábio Nunes' },
  people: [
    {
      avatarUrl: avatarUrl('Ana Souza'),
      id: 'ana',
      initials: 'AS',
      name: 'Ana Souza',
    },
    {
      avatarUrl: avatarUrl('Bruno Lima'),
      id: 'bruno',
      initials: 'BL',
      name: 'Bruno Lima',
    },
    {
      avatarUrl: avatarUrl('Carla Dias'),
      id: 'carla',
      initials: 'CD',
      name: 'Carla Dias',
    },
  ],
  tag: 'Cliente',
  time: '09:00',
  title: 'Apollo CRM - Planejamento da sprint',
}

export const meetingActions: WidgetAction[] = [
  { id: 'reschedule', label: 'Remarcar' },
  { id: 'cancel', label: 'Cancelar' },
]
