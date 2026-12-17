import BoltRoundedIcon from '@mui/icons-material/BoltRounded'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useRouterState } from '@tanstack/react-router'
import { useSelectors } from '../../data/store'

const secondaryListItems = [{ text: 'Search', to: '/search', icon: SearchRoundedIcon }] as const

/** Sidebar navigation with item counts. */
export const MenuContent = () => {
  const { counts, scheduledItems } = useSelectors()
  const mainListItems = [
    { text: 'Overview', to: '/', icon: HomeRoundedIcon },
    { text: 'Inbox', to: '/inbox', icon: InboxRoundedIcon, count: counts.inbox },
    { text: 'Next actions', to: '/next', icon: BoltRoundedIcon, count: counts.nextAction },
    { text: 'Projects', to: '/projects', icon: FolderRoundedIcon, count: counts.projects },
    { text: 'Schedule', to: '/calendar', icon: EventRoundedIcon, count: scheduledItems.length },
    { text: 'Completed', to: '/done', icon: TaskAltRoundedIcon, count: counts.done },
  ] as const

  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <Stack sx={{ p: 1, justifyContent: 'space-between', height: '100%' }}>
      <List dense>
        {mainListItems.map((item) => (
          <ListItem key={item.to} disablePadding sx={{ display: 'block' }}>
            <ListItemButton component={Link} to={item.to} selected={isActive(item.to)}>
              <ListItemIcon>
                <item.icon />
              </ListItemIcon>
              <ListItemText primary={item.text} />
              {'count' in item && (
                <Typography variant="caption" color="text.secondary">
                  {item.count}
                </Typography>
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <List dense>
        {secondaryListItems.map((item) => (
          <ListItem key={item.to} disablePadding sx={{ display: 'block' }}>
            <ListItemButton component={Link} to={item.to} selected={isActive(item.to)}>
              <ListItemIcon>
                <item.icon />
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Stack>
  )
}
