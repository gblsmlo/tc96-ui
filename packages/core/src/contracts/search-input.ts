export const searchInputVariantNames = ['default', 'outline'] as const
export type SearchInputVariant = (typeof searchInputVariantNames)[number]

export interface SearchInputContractProps {
  variant?: SearchInputVariant
}
