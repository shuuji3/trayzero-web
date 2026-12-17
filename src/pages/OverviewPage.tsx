import BoltRoundedIcon from '@mui/icons-material/BoltRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { CountCard } from '../components/CountCard'
import { DataInfoCard } from '../components/DataInfoCard'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { formatDateTime } from '../data/format'
import { useTrayzero } from '../data/store'

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <Stack spacing={1.5}>
    <Typography component="h2" variant="h6">
      {title}
    </Typography>
    {children}
  </Stack>
)

export const OverviewPage = () => {
  const { data, hasExport, selectors } = useTrayzero()
  const { counts, dueSoonItems, overdueItems, recentDoneItems, scheduledItems } = selectors

  return (
    <Stack spacing={2.5}>
      <PageHeader
        title="Overview"
        description={hasExport ? `Exported ${formatDateTime(data.exportedAt)}` : 'No export loaded'}
      />

      <Grid container spacing={2} columns={12}>
        <Grid size={{ xs: 6, md: 3 }}>
          <CountCard
            label="Inbox"
            value={counts.inbox}
            icon={InboxRoundedIcon}
            color="info"
            to="/inbox"
          />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <CountCard
            label="Next actions"
            value={counts.nextAction}
            icon={BoltRoundedIcon}
            color="primary"
            to="/next"
          />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <CountCard
            label="Scheduled"
            value={scheduledItems.length}
            icon={EventRoundedIcon}
            color="warning"
            to="/calendar"
          />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <CountCard
            label="Completed"
            value={counts.done}
            icon={TaskAltRoundedIcon}
            color="success"
            to="/done"
          />
        </Grid>
      </Grid>

      <DataInfoCard />

      <Section title="Due soon">
        <Stack spacing={1}>
          {overdueItems.length > 0 && (
            <Typography variant="body2" color="error">
              {overdueItems.length} overdue
            </Typography>
          )}
          <ItemList
            items={dueSoonItems.slice(0, 8)}
            emptyLabel="Nothing due in the next seven days."
            showStatus
          />
          <Box>
            <Button
              size="small"
              component={Link}
              to="/calendar"
              endIcon={<ChevronRightRoundedIcon />}
            >
              View schedule
            </Button>
          </Box>
        </Stack>
      </Section>

      <Section title="Recently completed">
        <ItemList
          items={recentDoneItems}
          emptyLabel="No completed items in this export."
          showProject
          showCompleted
        />
        <Box>
          <Button size="small" component={Link} to="/done" endIcon={<ChevronRightRoundedIcon />}>
            All completed items
          </Button>
        </Box>
      </Section>
    </Stack>
  )
}
