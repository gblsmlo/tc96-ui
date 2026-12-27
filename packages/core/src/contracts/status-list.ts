export const recordStatusNames = [
  'pending',
  'running',
  'done',
  'skipped',
  'failed',
] as const
export type RecordStatusContractName = (typeof recordStatusNames)[number]

export const recordStatusPartNames = [
  'RecordStatusList',
  'RecordStatusItem',
] as const
export type RecordStatusPartName = (typeof recordStatusPartNames)[number]

export interface RecordStatusItemContractProps {
  announcement?: string
  status: RecordStatusContractName
}
