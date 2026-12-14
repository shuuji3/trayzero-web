import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { statusLabels } from '../data/format'
import type { ItemStatus } from '../data/types'

const dotColors: Record<ItemStatus, string> = {
  inbox: 'info.main',
  nextAction: 'primary.main',
  calendar: 'warning.main',
  project: 'text.disabled',
  done: 'success.main',
}

/** Status as a colored dot plus text, so the state is not conveyed by color alone. */
export const StatusLabel = ({ status }: { status: ItemStatus }) => (
  <Stack component="span" direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
    <Box
      aria-hidden
      sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: dotColors[status], flexShrink: 0 }}
    />
    <Typography variant="caption" color="text.secondary">
      {statusLabels[status]}
    </Typography>
  </Stack>
)
