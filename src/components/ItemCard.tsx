import EventRoundedIcon from '@mui/icons-material/EventRounded'
import Box from '@mui/material/Box'
import ListItemButton from '@mui/material/ListItemButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useNavigate } from '@tanstack/react-router'
import { formatDue, isOverdue, isToday } from '../data/format'
import type { Item } from '../data/types'
import { useSelectors } from '../data/store'
import { ContextLabel } from './ContextLabel'
import { StatusLabel } from './StatusLabel'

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

/** One read-only list row; the surrounding list supplies the card and dividers. */
export const ItemCard = ({
  item,
  showStatus = false,
  showProject = true,
  showCompleted = false,
}: ItemCardProps) => {
  const navigate = useNavigate()
  const { projectById } = useSelectors()
  const project = item.projectId ? projectById.get(item.projectId) : undefined
  const done = item.status === 'done'
  const dueColor = isOverdue(item.dueAt)
    ? 'error.main'
    : isToday(item.dueAt)
      ? 'warning.main'
      : 'text.secondary'
  const meta = [
    item.isTwoMin ? '2 min' : null,
    item.energy,
    item.waitingOn ? `Waiting on ${item.waitingOn}` : null,
  ].filter(Boolean)

  return (
    <ListItemButton
      alignItems="flex-start"
      onClick={() => void navigate({ to: '/items/$itemId', params: { itemId: item.id } })}
      sx={{ px: 2, py: 1.5 }}
    >
      <Stack spacing={0.75} sx={{ minWidth: 0, width: '100%' }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
          <Typography
            variant="body1"
            sx={{
              flexGrow: 1,
              fontWeight: 500,
              lineHeight: 1.4,
              overflowWrap: 'anywhere',
              textDecoration: done ? 'line-through' : 'none',
              color: done ? 'text.secondary' : 'text.primary',
            }}
          >
            {item.title}
          </Typography>
          {showStatus && <StatusLabel status={item.status} />}
        </Stack>

        <Stack
          direction="row"
          useFlexGap
          sx={{ flexWrap: 'wrap', alignItems: 'center', gap: 1.25 }}
        >
          <ContextLabel contextId={item.contextId} />
          {showProject && project && (
            <Typography variant="caption" color="text.secondary">
              {project.title}
            </Typography>
          )}
          {item.dueAt && (
            <Stack component="span" direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <EventRoundedIcon aria-hidden sx={{ fontSize: 14, color: dueColor }} />
              <Typography variant="caption" sx={{ color: dueColor }}>
                {formatDue(item.dueAt)}
              </Typography>
            </Stack>
          )}
          {showCompleted && item.completedAt && (
            <Typography variant="caption" color="text.secondary">
              Completed {formatDue(item.completedAt)}
            </Typography>
          )}
          {meta.length > 0 && (
            <Typography variant="caption" color="text.secondary">
              {meta.join(' · ')}
            </Typography>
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
    </ListItemButton>
  )
}
