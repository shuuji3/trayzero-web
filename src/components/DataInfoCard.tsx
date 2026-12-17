import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { formatDateTime } from '../data/format'
import { useTrayzero } from '../data/store'

const facts = [
  { label: 'Items', key: 'total' },
  { label: 'Projects', key: 'projects' },
  { label: 'Contexts', key: 'contexts' },
] as const

/** Summary of the export the app is currently reading, with a way back to the bundled one. */
export const DataInfoCard = () => {
  const { data, fileName, source, hasExport, selectors, reset } = useTrayzero()
  const { counts } = selectors

  return (
    <Card variant="outlined">
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography component="h2" variant="subtitle2">
            Data source
          </Typography>
          {hasExport && <Chip size="small" label={`v${data.version}`} variant="outlined" />}
          <Chip size="small" label="Read-only" color="success" variant="outlined" />
          {hasExport && (
            <Chip
              size="small"
              label={source === 'uploaded' ? 'Uploaded' : 'Bundled export'}
              color={source === 'uploaded' ? 'info' : 'default'}
              variant={source === 'uploaded' ? 'filled' : 'outlined'}
            />
          )}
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

            <Stack spacing={1} sx={{ minWidth: 0, alignItems: { md: 'flex-end' } }}>
              <Stack spacing={0.25}>
                <Typography variant="caption" color="text.secondary">
                  Exported {formatDateTime(data.exportedAt)}
                </Typography>
                <Tooltip title={fileName ?? ''} placement="top">
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ wordBreak: 'break-all', maxWidth: { md: 520 } }}
                  >
                    {fileName}
                  </Typography>
                </Tooltip>
              </Stack>
              {source === 'uploaded' && (
                <Button size="small" onClick={reset} sx={{ alignSelf: { md: 'flex-end' } }}>
                  Use bundled export
                </Button>
              )}
            </Stack>
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No export loaded. Put a Trayzero backup json in `data/` and reload, or use Load JSON.
          </Typography>
        )}
      </Stack>
    </Card>
  )
}
