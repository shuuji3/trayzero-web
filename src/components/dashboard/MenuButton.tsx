import Badge, { badgeClasses } from '@mui/material/Badge'
import type { IconButtonProps } from '@mui/material/IconButton'
import IconButton from '@mui/material/IconButton'

interface MenuButtonProps extends IconButtonProps {
  showBadge?: boolean
}

/** Small icon button with an optional notification dot. */
export const MenuButton = ({ showBadge = false, ...props }: MenuButtonProps) => (
  <Badge
    color="error"
    variant="dot"
    invisible={!showBadge}
    sx={{ [`& .${badgeClasses.badge}`]: { right: 2, top: 2 } }}
  >
    <IconButton size="small" {...props} />
  </Badge>
)
