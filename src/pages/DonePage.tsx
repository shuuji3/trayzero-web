import Stack from '@mui/material/Stack'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { doneItems } from '../data/selectors'

export const DonePage = () => (
  <Stack spacing={2}>
    <PageHeader
      title="Completed"
      description={`${doneItems.length} completed ${doneItems.length === 1 ? 'item' : 'items'}, newest first.`}
    />
    <ItemList
      items={doneItems}
      emptyLabel="No completed items in this export."
      showProject
      showCompleted
    />
  </Stack>
)
