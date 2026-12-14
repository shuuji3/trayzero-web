import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { data, dataFileName } from '../data/trayzeroData'
import { counts } from '../data/selectors'
import { formatDateTime } from '../data/format'

const facts = [
  { label: 'Items', key: 'total' },
  { label: 'Projects', key: 'projects' },
  { label: 'Contexts', key: 'contexts' },
] as const

/** Summary of the export the app is currently reading. */
export const DataInfoCard = () => (
  <Card variant="outlined">
    <CardContent>
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography component="h2" variant="subtitle2">
            Data source
          </Typography>
          <Chip size="small" label={`v${data.version}`} variant="outlined" />
          <Chip size="small" label="Read-only" color="success" variant="outlined" />
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {facts.map((fact) => (
            <Stack key={fact.key} spacing={0.25}>
              <Typography variant="h5" component="p">
                {counts[fact.key]}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {fact.label}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider />

        <Stack spacing={0.25}>
          <Typography variant="caption" color="text.secondary">
            Exported {formatDateTime(data.exportedAt)}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', overflowWrap: 'anywhere' }}>
            {dataFileName}
          </Typography>
        </Stack>
      </Stack>
    </CardContent>
  </Card>
)
