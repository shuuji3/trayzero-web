import Stack from '@mui/material/Stack'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { useSelectors } from '../data/store'

export const InboxPage = () => {
  const { inboxItems } = useSelectors()

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Inbox"
        description={`${inboxItems.length} captured ${inboxItems.length === 1 ? 'item' : 'items'} waiting to be processed.`}
      />
      <ItemList items={inboxItems} emptyLabel="Inbox zero. Nothing to process." showProject />
    </Stack>
  )
}
