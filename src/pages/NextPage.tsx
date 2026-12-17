import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { useSelectors } from '../data/store'

export const NextPage = () => {
  const { nextActionGroups, nextActionItems, ungroupedNextActions } = useSelectors()
  const [contextFilter, setContextFilter] = useState('all')
  const groups =
    contextFilter === 'all'
      ? nextActionGroups
      : nextActionGroups.filter((group) => group.context.id === contextFilter)

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Next actions"
        description={`${nextActionItems.length} available actions across ${nextActionGroups.length} contexts.`}
      />

      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
        <Chip
          label={`All (${nextActionItems.length})`}
          color={contextFilter === 'all' ? 'primary' : 'default'}
          variant={contextFilter === 'all' ? 'filled' : 'outlined'}
          onClick={() => setContextFilter('all')}
        />
        {nextActionGroups.map((group) => (
          <Chip
            key={group.context.id}
            label={`${group.context.name} (${group.items.length})`}
            color={contextFilter === group.context.id ? 'primary' : 'default'}
            variant={contextFilter === group.context.id ? 'filled' : 'outlined'}
            onClick={() => setContextFilter(group.context.id)}
          />
        ))}
      </Stack>

      {groups.map((group) => (
        <Stack key={group.context.id} spacing={1}>
          <Typography component="h2" variant="h6">
            {group.context.name}
          </Typography>
          <ItemList items={group.items} emptyLabel="" showProject />
        </Stack>
      ))}

      {contextFilter === 'all' && ungroupedNextActions.length > 0 && (
        <Stack spacing={1}>
          <Typography component="h2" variant="h6">
            No context
          </Typography>
          <ItemList items={ungroupedNextActions} emptyLabel="" showProject />
        </Stack>
      )}

      {groups.length === 0 && contextFilter !== 'all' && (
        <Typography variant="body2" color="text.secondary">
          No next actions in this context.
        </Typography>
      )}
    </Stack>
  )
}
