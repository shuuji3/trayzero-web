import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '../components/PageHeader'
import { projectSummaries } from '../data/selectors'

const outcomeSx = {
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  whiteSpace: 'pre-line',
} as const

export const ProjectsPage = () => {
  const navigate = useNavigate()

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Projects"
        description={`${projectSummaries.length} projects in this export.`}
      />

      <Grid container spacing={2} columns={12}>
        {projectSummaries.map(({ project, openItems, completedItems }) => (
          <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea
                onClick={() =>
                  void navigate({ to: '/projects/$projectId', params: { projectId: project.id } })
                }
                sx={{ height: '100%' }}
              >
                <CardContent sx={{ height: '100%' }}>
                  <Stack spacing={1.25} sx={{ height: '100%' }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <FolderRoundedIcon fontSize="small" color="primary" />
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}
                      >
                        {project.title}
                      </Typography>
                    </Stack>

                    <Typography variant="body2" color="text.secondary" sx={outcomeSx}>
                      {project.outcome ?? 'No outcome recorded.'}
                    </Typography>

                    <Box sx={{ mt: 'auto' }}>
                      <Stack direction="row" spacing={1}>
                        <Chip size="small" label={`${openItems.length} open`} variant="outlined" />
                        <Chip
                          size="small"
                          label={`${completedItems.length} done`}
                          variant="outlined"
                        />
                        <Chip
                          size="small"
                          label={project.status}
                          color="success"
                          variant="outlined"
                        />
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}
