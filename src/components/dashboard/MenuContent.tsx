import HelpRoundedIcon from '@mui/icons-material/HelpRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import InfoRoundedIcon from '@mui/icons-material/InfoRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import { Link, useRouterState } from '@tanstack/react-router'

const mainListItems = [
  { text: 'Home', to: '/', icon: HomeRoundedIcon },
  { text: 'About', to: '/about', icon: InfoRoundedIcon },
] as const

const placeholderListItems = [
  { text: 'Settings', icon: SettingsRoundedIcon },
  { text: 'Feedback', icon: HelpRoundedIcon },
] as const

/** Sidebar navigation lists. */
export const MenuContent = () => {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      <List dense>
        {mainListItems.map((item) => (
          <ListItem key={item.to} disablePadding sx={{ display: 'block' }}>
            <ListItemButton component={Link} to={item.to} selected={pathname === item.to}>
              <ListItemIcon>
                <item.icon />
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <List dense>
        {placeholderListItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton disabled>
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
