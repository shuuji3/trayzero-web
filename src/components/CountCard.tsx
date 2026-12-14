import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { SvgIconComponent } from '@mui/icons-material'
import { Link } from '@tanstack/react-router'
import type { ChipColor } from '../data/format'

interface CountCardProps {
  label: string
  value: number
  icon: SvgIconComponent
  color?: ChipColor
  to?: '/' | '/inbox' | '/next' | '/calendar' | '/done' | '/projects'
}

const colorSx = {
  primary: 'primary.main',
  info: 'info.main',
  success: 'success.main',
  warning: 'warning.main',
  error: 'error.main',
  secondary: 'secondary.main',
  default: 'text.secondary',
} as const

/** Template-style stat card, optionally linking to the matching list. */
export const CountCard = ({ label, value, icon: Icon, color = 'primary', to }: CountCardProps) => {
  const content = (
    <CardContent sx={{ height: '100%' }}>
      <Stack sx={{ height: '100%', justifyContent: 'space-between', gap: 2 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography component="h2" variant="subtitle2" color="text.secondary">
            {label}
          </Typography>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'action.hover',
            }}
          >
            <Icon sx={{ fontSize: 18, color: colorSx[color] }} />
          </Box>
        </Stack>
        <Typography variant="h4" component="p">
          {value}
        </Typography>
      </Stack>
    </CardContent>
  )

  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      {to ? (
        <CardActionArea component={Link} to={to} sx={{ height: '100%' }}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  )
}
