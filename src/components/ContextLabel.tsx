import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded'
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded'
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { contextHex } from '../data/format'
import { useSelectors } from '../data/store'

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

interface ContextLabelProps {
  contextId: string | null
}

/** Context shown as a muted inline label with its Trayzero color and icon. */
export const ContextLabel = ({ contextId }: ContextLabelProps) => {
  const { contextById } = useSelectors()

  if (!contextId) {
    return null
  }
  const context = contextById.get(contextId)
  if (!context) {
    return (
      <Typography variant="caption" color="text.secondary">
        Unknown context
      </Typography>
    )
  }
  const Icon = icons[context.icon as keyof typeof icons] ?? PlaceRoundedIcon

  return (
    <Stack component="span" direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
      <Icon aria-hidden sx={{ fontSize: 14, color: contextHex(context.color) }} />
      <Typography variant="caption" color="text.secondary">
        {context.name}
      </Typography>
    </Stack>
  )
}
