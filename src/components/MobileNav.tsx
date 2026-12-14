import BoltRoundedIcon from '@mui/icons-material/BoltRounded'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Paper from '@mui/material/Paper'
import { useRouterState } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

const navItems = [
  { label: 'Overview', to: '/', icon: HomeRoundedIcon },
  { label: 'Inbox', to: '/inbox', icon: InboxRoundedIcon },
  { label: 'Next', to: '/next', icon: BoltRoundedIcon },
  { label: 'Projects', to: '/projects', icon: FolderRoundedIcon },
  { label: 'Schedule', to: '/calendar', icon: EventRoundedIcon },
] as const

/** Bottom navigation for phones; the desktop sidebar takes over from `md`. */
export const MobileNav = () => {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const active = navItems.find((item) => item.to === pathname)?.to ?? '/'

  return (
    <Paper
      elevation={8}
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 'appBar',
        pb: 'env(safe-area-inset-bottom)',
        borderTop: '1px solid',
        borderColor: 'divider',
        borderRadius: 0,
      }}
    >
      <BottomNavigation showLabels value={active}>
        {navItems.map((item) => (
          <BottomNavigationAction
            key={item.to}
            label={item.label}
            value={item.to}
            icon={<item.icon />}
            component={Link}
            to={item.to}
            sx={{ minWidth: 0 }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  )
}
