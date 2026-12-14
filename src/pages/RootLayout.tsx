import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { Outlet } from '@tanstack/react-router'
import { AppNavbar } from '../components/dashboard/AppNavbar'
import { Header } from '../components/dashboard/Header'
import { SideMenu } from '../components/dashboard/SideMenu'

/** Dashboard shell: sidebar, mobile navbar, and main content column. */
export const RootLayout = () => (
  <Box sx={{ display: 'flex' }}>
    <SideMenu />
    <AppNavbar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        backgroundColor: 'background.default',
        overflow: 'auto',
      }}
    >
      <Stack
        spacing={2}
        sx={{
          alignItems: 'center',
          mx: 3,
          pb: 5,
          mt: { xs: 8, md: 0 },
        }}
      >
        <Header />
        <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1700px' } }}>
          <Outlet />
        </Box>
      </Stack>
    </Box>
  </Box>
)
