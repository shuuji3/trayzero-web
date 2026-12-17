import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getRouteApi, useRouter } from '@tanstack/react-router'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { formatDate } from '../data/format'
import { useSelectors } from '../data/store'

const routeApi = getRouteApi('/projects/$projectId')

export const ProjectDetailPage = () => {
  const router = useRouter()
  const { projectById, projectItems } = useSelectors()
  const { projectId } = routeApi.useParams()
  const project = projectById.get(projectId)

  if (!project) {
    return (
      <Stack spacing={2}>
        <PageHeader
          title="Project not found"
          description="This project is not part of the export."
        />
        <Button onClick={() => router.history.back()} startIcon={<ArrowBackRoundedIcon />}>
          Go back
        </Button>
      </Stack>
    )
  }

  const items = projectItems(project.id)
  const openItems = items.filter((item) => item.status !== 'done')
  const completedItems = items.filter((item) => item.status === 'done')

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
        title={project.title}
        description={`Created ${formatDate(project.createdAt)} · updated ${formatDate(project.updatedAt)}`}
        action={
          <Stack direction="row" spacing={1}>
            <Chip size="small" label={project.status} color="success" variant="outlined" />
            {project.sequential && <Chip size="small" label="Sequential" variant="outlined" />}
          </Stack>
        }
      />

      <Card variant="outlined">
        <CardContent>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Outcome
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}
          >
            {project.outcome ?? 'No outcome recorded.'}
          </Typography>
        </CardContent>
      </Card>

      <Stack spacing={1}>
        <Typography component="h2" variant="h6">
          Open ({openItems.length})
        </Typography>
        <ItemList items={openItems} emptyLabel="No open items." showStatus />
      </Stack>

      <Stack spacing={1}>
        <Typography component="h2" variant="h6">
          Completed ({completedItems.length})
        </Typography>
        <ItemList
          items={completedItems}
          emptyLabel="No completed items."
          showStatus
          showCompleted
        />
      </Stack>
    </Stack>
  )
}
