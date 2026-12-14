import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { Outlet } from '@tanstack/react-router'
import { AppNavbar } from '../components/dashboard/AppNavbar'
import { Header } from '../components/dashboard/Header'
import { SideMenu } from '../components/dashboard/SideMenu'
import { MobileNav } from '../components/MobileNav'

/** Shell: desktop sidebar, mobile app bar and bottom navigation, main column. */
export const RootLayout = () => (
  <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
    <SideMenu />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        minWidth: 0,
        backgroundColor: 'background.default',
        overflow: 'auto',
      }}
    >
      <AppNavbar />
      <Stack
        spacing={2}
        sx={{
          alignItems: 'center',
          mx: { xs: 1.5, md: 3 },
          pb: { xs: 12, md: 5 },
          mt: { xs: 9, md: 0 },
        }}
      >
        <Header />
        <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1200px' } }}>
          <Outlet />
        </Box>
      </Stack>
    </Box>
    <MobileNav />
  </Box>
)
