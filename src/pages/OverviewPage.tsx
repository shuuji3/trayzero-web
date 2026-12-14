import BoltRoundedIcon from '@mui/icons-material/BoltRounded'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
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
import {
  counts,
  dueSoonItems,
  overdueItems,
  recentDoneItems,
  scheduledItems,
} from '../data/selectors'
import { data } from '../data/trayzeroData'

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <Stack spacing={1.5}>
    <Typography component="h2" variant="h6">
      {title}
    </Typography>
    {children}
  </Stack>
)

export const OverviewPage = () => (
  <Stack spacing={2.5}>
    <PageHeader
      title="Overview"
      description={`Exported ${formatDateTime(data.exportedAt)} · read-only`}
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
      <Card variant="outlined">
        <CardContent>
          {overdueItems.length > 0 && (
            <Typography variant="body2" color="error" sx={{ mb: 1.5 }}>
              {overdueItems.length} overdue
            </Typography>
          )}
          <ItemList
            items={dueSoonItems.slice(0, 8)}
            emptyLabel="Nothing due in the next seven days."
            showStatus
          />
          <Box sx={{ mt: 2 }}>
            <Button size="small" component={Link} to="/calendar">
              View schedule
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Section>

    <Section title="Recently completed">
      <ItemList
        items={recentDoneItems}
        emptyLabel="No completed items in this export."
        showProject
        showCompleted
      />
      <Box>
        <Button size="small" component={Link} to="/done">
          All completed items
        </Button>
      </Box>
    </Section>
  </Stack>
)
