import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import IconButton from '@mui/material/IconButton'
import { useColorScheme } from '@mui/material/styles'

/** Toggles between the light and dark color schemes of the theme. */
export const ColorModeIconDropdown = () => {
  const { mode, setMode } = useColorScheme()
  const isDark = mode === 'dark'

  return (
    <IconButton
      size="small"
      aria-label="Toggle color mode"
      onClick={() => setMode(isDark ? 'light' : 'dark')}
    >
      {isDark ? (
        <LightModeRoundedIcon fontSize="small" />
      ) : (
        <DarkModeRoundedIcon fontSize="small" />
      )}
    </IconButton>
  )
}
