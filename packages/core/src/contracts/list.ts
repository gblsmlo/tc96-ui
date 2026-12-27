export const listVariantNames = ['outline', 'plain'] as const
export type ListContractVariant = (typeof listVariantNames)[number]

export interface ListContractProps {
  variant?: ListContractVariant
}
