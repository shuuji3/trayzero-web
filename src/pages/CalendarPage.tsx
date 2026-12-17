import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { todayKey } from '../data/clock'
import { formatDay } from '../data/format'
import { useSelectors } from '../data/store'

const dayHeading = (key: string) => {
  if (key === todayKey) {
    return `Today · ${formatDay(key)}`
  }
  return key < todayKey ? `Overdue · ${formatDay(key)}` : formatDay(key)
}

export const CalendarPage = () => {
  const { scheduledByDay, scheduledItems } = useSelectors()

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Schedule"
        description={`${scheduledItems.length} dated ${scheduledItems.length === 1 ? 'item' : 'items'}, earliest first.`}
      />

      {scheduledByDay.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          Nothing is scheduled in this export.
        </Typography>
      )}

      {scheduledByDay.map((day) => (
        <Stack key={day.dateKey} spacing={1}>
          <Typography
            component="h2"
            variant="subtitle1"
            color={day.dateKey < todayKey ? 'error' : 'text.primary'}
            sx={{ fontWeight: 600 }}
          >
            {dayHeading(day.dateKey)}
          </Typography>
          <ItemList items={day.items} emptyLabel="" showStatus showProject />
        </Stack>
      ))}
    </Stack>
  )
}
