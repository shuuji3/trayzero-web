import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useNavigate } from '@tanstack/react-router'
import type { Item } from '../data/types'
import { formatDue, isOverdue, isToday, statusColors, statusLabels } from '../data/format'
import { projectById } from '../data/selectors'
import { ContextChip } from './ContextChip'

interface ItemCardProps {
  item: Item
  showStatus?: boolean
  showProject?: boolean
  showCompleted?: boolean
}

const noteSx = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  whiteSpace: 'pre-line',
} as const

/** Compact read-only row that links to the item detail view. */
export const ItemCard = ({
  item,
  showStatus = false,
  showProject = true,
  showCompleted = false,
}: ItemCardProps) => {
  const navigate = useNavigate()
  const project = item.projectId ? projectById.get(item.projectId) : undefined
  const done = item.status === 'done'
  const dueColor = isOverdue(item.dueAt) ? 'error' : isToday(item.dueAt) ? 'warning' : 'default'

  return (
    <Card variant="outlined">
      <CardActionArea
        onClick={() => void navigate({ to: '/items/$itemId', params: { itemId: item.id } })}
        sx={{ p: 1.5, alignItems: 'stretch' }}
      >
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
            <Typography
              variant="body1"
              sx={{
                flexGrow: 1,
                fontWeight: 500,
                overflowWrap: 'anywhere',
                textDecoration: done ? 'line-through' : 'none',
                color: done ? 'text.secondary' : 'text.primary',
              }}
            >
              {item.title}
            </Typography>
            {showStatus && (
              <Chip
                size="small"
                label={statusLabels[item.status]}
                color={statusColors[item.status]}
                variant="outlined"
              />
            )}
          </Stack>

          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75 }}>
            {showProject && project && (
              <Chip size="small" variant="outlined" label={project.title} />
            )}
            <ContextChip contextId={item.contextId} />
            {item.dueAt && <Chip size="small" color={dueColor} label={formatDue(item.dueAt)} />}
            {showCompleted && item.completedAt && (
              <Chip size="small" variant="outlined" label={`Done ${formatDue(item.completedAt)}`} />
            )}
            {item.isTwoMin && <Chip size="small" variant="outlined" label="2 min" />}
            {item.energy && <Chip size="small" variant="outlined" label={item.energy} />}
            {item.waitingOn && (
              <Chip size="small" variant="outlined" label={`Waiting on ${item.waitingOn}`} />
            )}
          </Stack>

          {item.notes && (
            <Box>
              <Typography variant="body2" color="text.secondary" sx={noteSx}>
                {item.notes}
              </Typography>
            </Box>
          )}
        </Stack>
      </CardActionArea>
    </Card>
  )
}
