import Card from '@mui/material/Card'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import Typography from '@mui/material/Typography'
import { Fragment } from 'react'
import type { Item } from '../data/types'
import { ItemCard } from './ItemCard'

interface ItemListProps {
  items: Item[]
  emptyLabel: string
  showStatus?: boolean
  showProject?: boolean
  showCompleted?: boolean
}

/** Card of divided list rows with an empty state. */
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
    <Card variant="outlined" sx={{ p: 0, overflow: 'hidden' }}>
      <List disablePadding>
        {items.map((item, index) => (
          <Fragment key={item.id}>
            {index > 0 && <Divider component="li" />}
            <ItemCard
              item={item}
              showStatus={showStatus}
              showProject={showProject}
              showCompleted={showCompleted}
            />
          </Fragment>
        ))}
      </List>
    </Card>
  )
}
