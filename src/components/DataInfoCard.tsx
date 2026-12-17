import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { formatDateTime } from '../data/format'
import { counts } from '../data/selectors'
import { data, dataFileName, hasExport } from '../data/trayzeroData'

const facts = [
  { label: 'Items', key: 'total' },
  { label: 'Projects', key: 'projects' },
  { label: 'Contexts', key: 'contexts' },
] as const

/** Summary of the export the app is currently reading. */
export const DataInfoCard = () => (
  <Card variant="outlined">
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography component="h2" variant="subtitle2">
          Data source
        </Typography>
        {hasExport && <Chip size="small" label={`v${data.version}`} variant="outlined" />}
        <Chip size="small" label="Read-only" color="success" variant="outlined" />
      </Stack>

      <Divider />

      {hasExport ? (
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 2, md: 3 }}
          sx={{ justifyContent: 'space-between' }}
        >
          <Stack direction="row" spacing={4}>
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

          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary">
              Exported {formatDateTime(data.exportedAt)}
            </Typography>
            <Tooltip title={dataFileName ?? ''} placement="top">
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ wordBreak: 'break-all', maxWidth: { md: 520 } }}
              >
                {dataFileName}
              </Typography>
            </Tooltip>
          </Stack>
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No export loaded. Put a Trayzero backup json in `data/` and reload.
        </Typography>
      )}
    </Stack>
  </Card>
)
