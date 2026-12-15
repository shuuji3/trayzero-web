import Box from '@mui/material/Box'

/** App mark: the Noto 2D inbox tray used for the icon and favicon. */
export const Logo = () => (
  <Box
    component="img"
    src="/app-icon.svg"
    alt=""
    aria-hidden
    sx={{ width: 24, height: 24, flexShrink: 0 }}
  />
)
