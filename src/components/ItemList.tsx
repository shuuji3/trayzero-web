import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Item } from '../data/types'
import { ItemCard } from './ItemCard'

interface ItemListProps {
  items: Item[]
  emptyLabel: string
  showStatus?: boolean
  showProject?: boolean
  showCompleted?: boolean
}

/** Read-only item list with an empty state. */
export const ItemList = ({
  items,
  emptyLabel,
  showStatus,
  showProject,
  showCompleted,
}: ItemListProps) => {
  if (items.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
        {emptyLabel}
      </Typography>
    )
  }

  return (
    <Stack spacing={1}>
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          showStatus={showStatus}
          showProject={showProject}
          showCompleted={showCompleted}
        />
      ))}
    </Stack>
  )
}
