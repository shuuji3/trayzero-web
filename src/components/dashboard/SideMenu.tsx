import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import { formatDateTime } from '../../data/format'
import { useTrayzero } from '../../data/store'
import { Logo } from './Logo'
import { RepoLink } from './RepoLink'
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
export const SideMenu = () => {
  const { data, hasExport, selectors } = useTrayzero()
  const { counts } = selectors

  return (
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
            read-only GTD viewer
          </Typography>
        </Box>
      </Stack>
      <Divider />
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <MenuContent />
      </Box>
      <Stack spacing={0.25} sx={{ px: 2, pt: 2 }}>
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
      <Box sx={{ px: 2, pt: 1, pb: 2 }}>
        <RepoLink />
      </Box>
    </Drawer>
  )
}
