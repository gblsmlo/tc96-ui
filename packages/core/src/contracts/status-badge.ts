export const statusBadgeStatusNames = [
  'default',
  'plan',
  'run',
  'success',
  'warning',
  'error',
] as const
export type StatusBadgeContractStatus = (typeof statusBadgeStatusNames)[number]

export interface StatusBadgeContractProps {
  status?: StatusBadgeContractStatus
}
