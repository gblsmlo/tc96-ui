import { FireIcon, SparkleIcon, TargetIcon } from '@phosphor-icons/react'

export const achievementCount = { total: 3, unlocked: 1 }

export const achievements = [
  {
    detail: 'Termine sua primeira sessão',
    icon: <SparkleIcon aria-hidden="true" />,
    id: 'first-session',
    label: 'Primeiro passo',
    unlocked: true,
  },
  {
    detail: 'Estude 5 dias seguidos',
    icon: <FireIcon aria-hidden="true" />,
    id: 'streak',
    label: 'Em chamas',
    progress: '2/5',
    unlocked: false,
  },
  {
    detail: '90% em 10 cartões ou mais',
    icon: <TargetIcon aria-hidden="true" />,
    id: 'accuracy',
    label: 'Olho afiado',
    unlocked: false,
  },
]

export const level = {
  current: 4,
  next: 5,
  xp: { current: 180, ratio: 0.72, remaining: '70', target: 250, total: '930' },
}

export const streakDays = 2

export const quests = [
  {
    done: false,
    icon: <SparkleIcon aria-hidden="true" />,
    id: 'level',
    label: 'Chegue ao nível 5',
    progress: { current: 180, target: 250 },
  },
  {
    done: false,
    icon: <FireIcon aria-hidden="true" />,
    id: 'days',
    label: 'Estude 5 dias seguidos',
    progress: { current: 2, target: 5 },
  },
  {
    detail: 'Termine sua primeira sessão',
    done: true,
    icon: <TargetIcon aria-hidden="true" />,
    id: 'first-session',
    label: 'Primeiro passo',
  },
]

export const studyWeek = [
  { active: true, id: '2026-09-27', label: 'dom.' },
  { active: false, id: '2026-09-28', label: 'seg.' },
  { active: true, id: '2026-09-29', label: 'ter.' },
  { active: true, id: '2026-09-30', label: 'qua.' },
  { active: false, id: '2026-10-01', label: 'qui.' },
  { active: true, id: '2026-10-02', label: 'sex.' },
  { active: true, id: '2026-10-03', label: 'sáb.', today: true },
]
