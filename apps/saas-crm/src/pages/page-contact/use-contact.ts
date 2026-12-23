import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  changeContact,
  contactCatalogsQuery,
  contactQuery,
  contactsKey,
  type ContactValues,
} from '../../api/contacts.ts'
import { HttpError } from '../../api/http.ts'

export function useContact(contactId: string) {
  const queryClient = useQueryClient()
  const contact = useQuery(contactQuery(contactId))
  const catalogs = useQuery(contactCatalogsQuery)
  const change = useMutation({
    mutationFn: (values: ContactValues) => changeContact(contactId, values),
    onSettled: () => queryClient.invalidateQueries({ queryKey: contactsKey }),
  })

  return {
    catalogs: catalogs.data,
    change: change.mutate,
    error: contact.isError && !contact.isFetching,
    notFound:
      contact.error instanceof HttpError && contact.error.status === 404,
    record: contact.data,
    retry: () => void contact.refetch(),
    writeFailed: change.isError,
  }
}
