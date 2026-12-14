import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded'
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded'
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded'
import Chip from '@mui/material/Chip'
import { contextHex } from '../data/format'
import { contextById } from '../data/selectors'

const icons = {
  computer: ComputerRoundedIcon,
  phone: PhoneRoundedIcon,
  label: LocalOfferRoundedIcon,
  hourglass_top: HourglassTopRoundedIcon,
  shopping_bag: ShoppingBagRoundedIcon,
  business_center: BusinessCenterRoundedIcon,
  home: HomeRoundedIcon,
  errands: ShoppingBagRoundedIcon,
  public: PublicRoundedIcon,
} as const

interface ContextChipProps {
  contextId: string | null
  size?: 'small' | 'medium'
}

/** Read-only chip showing the item's context and its Trayzero color. */
export const ContextChip = ({ contextId, size = 'small' }: ContextChipProps) => {
  if (!contextId) {
    return null
  }
  const context = contextById.get(contextId)
  if (!context) {
    return <Chip size={size} variant="outlined" label="Unknown context" />
  }
  const Icon = icons[context.icon as keyof typeof icons] ?? PlaceRoundedIcon
  const color = contextHex(context.color)

  return (
    <Chip
      size={size}
      variant="outlined"
      icon={<Icon />}
      label={context.name}
      sx={{
        borderColor: `${color}66`,
        '& .MuiChip-icon': { color },
      }}
    />
  )
}
