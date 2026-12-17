import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import AppBar from '@mui/material/AppBar'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import MuiToolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import { useNavigate } from '@tanstack/react-router'
import { DataUploadIconButton } from '../DataUploadButton'
import { ColorModeIconDropdown } from './ColorModeIconDropdown'
import { Logo } from './Logo'

const Toolbar = styled(MuiToolbar)({
  width: '100%',
  padding: '8px 12px',
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
  flexShrink: 0,
})

/** Fixed top bar shown below the `md` breakpoint. */
export const AppNavbar = () => {
  const navigate = useNavigate()

  return (
    <AppBar
      position="fixed"
      sx={{
        display: { xs: 'auto', md: 'none' },
        boxShadow: 0,
        bgcolor: 'background.paper',
        backgroundImage: 'none',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar variant="regular">
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mr: 'auto' }}>
          <Logo />
          <Typography variant="h6" component="p" sx={{ color: 'text.primary' }}>
            trayzero-web
          </Typography>
        </Stack>
        <Tooltip title="Search">
          <IconButton
            size="small"
            aria-label="Search"
            onClick={() => void navigate({ to: '/search', search: { q: '' } })}
          >
            <SearchRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <DataUploadIconButton />
        <ColorModeIconDropdown />
      </Toolbar>
    </AppBar>
  )
}
