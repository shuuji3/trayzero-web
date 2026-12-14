import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import { CardAlert } from './CardAlert'
import { MenuContent } from './MenuContent'
import { OptionsMenu } from './OptionsMenu'
import { SelectContent } from './SelectContent'

const drawerWidth = 240

const Drawer = styled(MuiDrawer)({
  width: drawerWidth,
  flexShrink: 0,
  boxSizing: 'border-box',
  [`& .${drawerClasses.paper}`]: {
    width: drawerWidth,
    boxSizing: 'border-box',
    backgroundColor: 'background.paper',
    backgroundImage: 'none',
  },
})

/** Permanent desktop sidebar. */
export const SideMenu = () => (
  <Drawer
    variant="permanent"
    sx={{
      display: { xs: 'none', md: 'block' },
      [`& .${drawerClasses.paper}`]: {
        borderRight: '1px solid',
        borderColor: 'divider',
      },
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5 }}>
      <Box sx={{ overflow: 'hidden' }}>
        <SelectContent />
      </Box>
    </Box>
    <Divider />
    <Box
      sx={{
        overflow: 'auto',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <MenuContent />
      <CardAlert />
    </Box>
    <Stack
      direction="row"
      sx={{
        p: 2,
        gap: 1,
        alignItems: 'center',
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Avatar sizes="small" alt="trayzero" sx={{ width: 36, height: 36, fontSize: 14 }}>
        TZ
      </Avatar>
      <Box sx={{ mr: 'auto', minWidth: 0 }}>
        <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>
          trayzero
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          local workspace
        </Typography>
      </Box>
      <OptionsMenu />
    </Stack>
  </Drawer>
)
