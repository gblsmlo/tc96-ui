import type { ReactNode } from 'react'

/** Experience points of a learner toward the next level. */
export interface XpProgress {
  /** XP earned in the current level. */
  current: number
  /** XP needed to finish the current level. */
  target: number
  /** XP earned over all levels. */
  total: number
}

/** One day of the streak week. */
export interface StreakDay {
  /** Whether the user was active that day. */
  active: boolean
  /** Stable key of the day. */
  id: string
  /** Day name, announced to screen readers. */
  label: string
  /** Marks the current day. */
  today?: boolean
}

/** An achievement that can be locked or unlocked. */
export interface Achievement {
  /** What the achievement asks for or rewards. */
  detail: string
  /** Icon shown in the frame. */
  icon: ReactNode
  /** Stable key of the achievement. */
  id: string
  /** Achievement name. */
  label: string
  /** Progress shown while the achievement is locked. */
  progress?: { current: number; target: number }
  /** Whether the achievement was earned. */
  unlocked: boolean
}

/** A task that can be pending or done. */
export interface Quest {
  /** Description shown under the label while there is no progress. */
  detail?: ReactNode
  /** Whether the quest is complete. */
  done: boolean
  /** Icon shown in the frame. */
  icon: ReactNode
  /** Stable key of the quest. */
  id: string
  /** Quest name. */
  label: string
  /** Progress shown while the quest is pending. */
  progress?: { current: number; target: number }
}
