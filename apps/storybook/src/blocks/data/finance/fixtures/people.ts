import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const person = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

/** The people of the house; Helena is the person on screen. */
export const housePeople = [
  person('helena', 'Helena'),
  person('rafael', 'Rafael'),
  person('lia', 'Lia'),
  person('theo', 'Theo'),
]

export const housePersonOptions = housePeople.map(
  ({ id, imageUrl, label }) => ({ imageUrl, label, value: id }),
)
