import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getRouteApi, useRouter } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { ContextChip } from '../components/ContextChip'
import { PageHeader } from '../components/PageHeader'
import {
  energyLabels,
  formatDateTime,
  formatDue,
  formatEstimate,
  recurrenceLabel,
  statusColors,
  statusLabels,
} from '../data/format'
import { itemById, projectById } from '../data/selectors'

const DetailRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.25, sm: 2 }} sx={{ py: 1 }}>
    <Typography variant="body2" color="text.secondary" sx={{ minWidth: 120 }}>
      {label}
    </Typography>
    <Stack component="div" direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
      {children}
    </Stack>
  </Stack>
)

const routeApi = getRouteApi('/items/$itemId')

export const ItemDetailPage = () => {
  const router = useRouter()
  const { itemId } = routeApi.useParams()
  const item = itemById.get(itemId)
  if (!item) {
    return (
      <Stack spacing={2}>
        <PageHeader title="Item not found" description="This item is not part of the export." />
        <Button onClick={() => router.history.back()} startIcon={<ArrowBackRoundedIcon />}>
          Go back
        </Button>
      </Stack>
    )
  }

  const project = item.projectId ? projectById.get(item.projectId) : undefined
  const recurrence = recurrenceLabel(item)
  const estimate = formatEstimate(item.timeEstimateMinutes)

  return (
    <Stack spacing={2}>
      <Button
        size="small"
        onClick={() => router.history.back()}
        startIcon={<ArrowBackRoundedIcon />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Back
      </Button>

      <PageHeader
        title={item.title}
        description={`Created ${formatDateTime(item.createdAt)} · updated ${formatDateTime(item.updatedAt)}`}
        action={
          <Chip
            label={statusLabels[item.status]}
            color={statusColors[item.status]}
            variant="outlined"
          />
        }
      />

      <Card variant="outlined">
        <CardContent>
          <Stack divider={<Divider flexItem />} sx={{ '& > *:first-of-type': { pt: 0 } }}>
            {project && (
              <DetailRow label="Project">
                <Button
                  size="small"
                  onClick={() =>
                    void router.navigate({
                      to: '/projects/$projectId',
                      params: { projectId: project.id },
                    })
                  }
                >
                  {project.title}
                </Button>
              </DetailRow>
            )}
            {item.contextId && (
              <DetailRow label="Context">
                <ContextChip contextId={item.contextId} size="medium" />
              </DetailRow>
            )}
            {item.dueAt && (
              <DetailRow label="Due">
                <Typography variant="body2">{formatDue(item.dueAt)}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatDateTime(item.dueAt)}
                </Typography>
              </DetailRow>
            )}
            {item.deferUntil && (
              <DetailRow label="Defer until">
                <Typography variant="body2">{formatDateTime(item.deferUntil)}</Typography>
              </DetailRow>
            )}
            {item.waitingOn && (
              <DetailRow label="Waiting on">
                <Typography variant="body2">{item.waitingOn}</Typography>
              </DetailRow>
            )}
            {item.priority && (
              <DetailRow label="Priority">
                <Typography variant="body2">{item.priority}</Typography>
              </DetailRow>
            )}
            {item.energy && (
              <DetailRow label="Energy">
                <Typography variant="body2">{energyLabels[item.energy]}</Typography>
              </DetailRow>
            )}
            {estimate && (
              <DetailRow label="Estimate">
                <Typography variant="body2">{estimate}</Typography>
              </DetailRow>
            )}
            {(item.isTwoMin || item.isAppointment || item.isAllDay) && (
              <DetailRow label="Flags">
                {item.isTwoMin && <Chip size="small" label="Two minute" variant="outlined" />}
                {item.isAppointment && <Chip size="small" label="Appointment" variant="outlined" />}
                {item.isAllDay && <Chip size="small" label="All day" variant="outlined" />}
              </DetailRow>
            )}
            {recurrence && (
              <DetailRow label="Recurrence">
                <Typography variant="body2">{recurrence}</Typography>
              </DetailRow>
            )}
            {item.completedAt && (
              <DetailRow label="Completed">
                <Typography variant="body2">{formatDateTime(item.completedAt)}</Typography>
              </DetailRow>
            )}
            {item.focusedAt && (
              <DetailRow label="Focused">
                <Typography variant="body2">{formatDateTime(item.focusedAt)}</Typography>
              </DetailRow>
            )}
          </Stack>
        </CardContent>
      </Card>

      <Card variant="outlined">
        <CardContent>
          <Typography component="h2" variant="subtitle2" sx={{ mb: 1 }}>
            Notes
          </Typography>
          <Typography
            variant="body2"
            color={item.notes ? 'text.primary' : 'text.secondary'}
            sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}
          >
            {item.notes ?? 'No notes.'}
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
