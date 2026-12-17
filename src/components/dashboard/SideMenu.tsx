import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import { counts } from '../../data/selectors'
import { formatDateTime } from '../../data/format'
import { data, hasExport } from '../../data/trayzeroData'
import { Logo } from './Logo'
import { MenuContent } from './MenuContent'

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
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', p: 2 }}>
      <Logo />
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
          trayzero-web
        </Typography>
        <Typography variant="caption" color="text.secondary">
          newest export
        </Typography>
      </Box>
    </Stack>
    <Divider />
    <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
      <MenuContent />
    </Box>
    <Stack spacing={0.25} sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      {hasExport ? (
        <>
          <Typography variant="caption" color="text.secondary">
            Exported {formatDateTime(data.exportedAt)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            v{data.version} · {counts.total} items · {counts.projects} projects
          </Typography>
        </>
      ) : (
        <Typography variant="caption" color="text.secondary">
          No export loaded
        </Typography>
      )}
    </Stack>
  </Drawer>
)
