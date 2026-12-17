import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '../components/PageHeader'
import { useSelectors } from '../data/store'

const outcomeSx = {
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  whiteSpace: 'pre-line',
} as const

export const ProjectsPage = () => {
  const navigate = useNavigate()
  const { projectSummaries } = useSelectors()

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Projects"
        description={`${projectSummaries.length} projects in this export.`}
      />

      <Grid container spacing={2} columns={12}>
        {projectSummaries.map(({ project, openItems, completedItems }) => {
          const total = openItems.length + completedItems.length
          const progress = total === 0 ? 0 : (completedItems.length / total) * 100

          return (
            <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardActionArea
                  onClick={() =>
                    void navigate({ to: '/projects/$projectId', params: { projectId: project.id } })
                  }
                  sx={{ height: '100%' }}
                >
                  <CardContent sx={{ height: '100%' }}>
                    <Stack spacing={1.5} sx={{ height: '100%' }}>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <FolderRoundedIcon fontSize="small" color="primary" />
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 600, overflowWrap: 'anywhere', minWidth: 0 }}
                        >
                          {project.title}
                        </Typography>
                      </Stack>

                      <Tooltip
                        title={project.outcome ?? ''}
                        placement="top"
                        disableHoverListener={!project.outcome}
                      >
                        <Typography variant="body2" color="text.secondary" sx={outcomeSx}>
                          {project.outcome ?? 'No outcome recorded.'}
                        </Typography>
                      </Tooltip>

                      <Box sx={{ mt: 'auto' }}>
                        <Stack spacing={0.75}>
                          <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{ height: 6, borderRadius: 3 }}
                          />
                          <Stack
                            direction="row"
                            sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                          >
                            <Typography variant="caption" color="text.secondary">
                              {openItems.length} open · {completedItems.length} done
                            </Typography>
                            <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                              <Box
                                aria-hidden
                                sx={{
                                  width: 7,
                                  height: 7,
                                  borderRadius: '50%',
                                  bgcolor: 'success.main',
                                }}
                              />
                              <Typography variant="caption" color="text.secondary">
                                {project.status}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Stack>
                      </Box>
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </Stack>
  )
}
