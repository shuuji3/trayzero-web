import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Drawer, { drawerClasses } from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { CardAlert } from './CardAlert'
import { MenuButton } from './MenuButton'
import { MenuContent } from './MenuContent'

interface SideMenuMobileProps {
  open: boolean
  toggleDrawer: (newOpen: boolean) => () => void
}

/** Slide-out sidebar used below the `md` breakpoint. */
export const SideMenuMobile = ({ open, toggleDrawer }: SideMenuMobileProps) => (
  <Drawer
    anchor="right"
    open={open}
    onClose={toggleDrawer(false)}
    sx={{
      zIndex: (theme) => theme.zIndex.drawer + 1,
      [`& .${drawerClasses.paper}`]: {
        backgroundImage: 'none',
        backgroundColor: 'background.paper',
      },
    }}
  >
    <Stack
      sx={{
        maxWidth: '70dvw',
        height: '100%',
      }}
    >
      <Stack direction="row" sx={{ p: 2, pb: 0, gap: 1 }}>
        <Stack direction="row" sx={{ gap: 1, alignItems: 'center', flexGrow: 1, p: 1 }}>
          <Avatar sizes="small" alt="trayzero" sx={{ width: 24, height: 24, fontSize: 11 }}>
            TZ
          </Avatar>
          <Typography component="p" variant="h6">
            trayzero
          </Typography>
        </Stack>
        <MenuButton showBadge aria-label="Notifications">
          <NotificationsRoundedIcon />
        </MenuButton>
      </Stack>
      <Divider />
      <Stack sx={{ flexGrow: 1 }}>
        <MenuContent />
        <Divider />
      </Stack>
      <CardAlert />
      <Stack sx={{ p: 2 }}>
        <Button variant="outlined" fullWidth startIcon={<LogoutRoundedIcon />}>
          Logout
        </Button>
      </Stack>
    </Stack>
  </Drawer>
)
