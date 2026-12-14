import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import { useId } from 'react'

export interface StatCardProps {
  title: string
  value: string
  interval: string
  trend: 'up' | 'down' | 'neutral'
  data: number[]
}

const trendValues = { up: '+25%', down: '-25%', neutral: '+5%' }

const labelColors = {
  up: 'success',
  down: 'error',
  neutral: 'default',
} as const

/** Inline sparkline drawn without any charting package. */
const SparkLine = ({ color, data }: { color: string; data: number[] }) => {
  const gradientId = useId()
  const max = Math.max(...data)
  const min = Math.min(...data)
  const span = max - min || 1
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 48 - ((value - min) / span) * 44
      return `${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ')

  return (
    <Box sx={{ width: '100%', height: 50 }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 50"
        preserveAspectRatio="none"
        role="img"
        aria-label="Trend sparkline"
      >
        <defs>
          <linearGradient id={gradientId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <polygon points={`0,50 ${points} 100,50`} fill={`url(#${gradientId})`} />
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Box>
  )
}

export const StatCard = ({ title, value, interval, trend, data }: StatCardProps) => {
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'

  const trendColors = {
    up: isLight ? theme.palette.success.main : theme.palette.success.dark,
    down: isLight ? theme.palette.error.main : theme.palette.error.dark,
    neutral: isLight ? theme.palette.grey[400] : theme.palette.grey[700],
  }

  return (
    <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Stack direction="column" sx={{ justifyContent: 'space-between', flexGrow: 1, gap: 1 }}>
          <Stack sx={{ justifyContent: 'space-between' }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h4" component="p">
                {value}
              </Typography>
              <Chip size="small" color={labelColors[trend]} label={trendValues[trend]} />
            </Stack>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {interval}
            </Typography>
          </Stack>
          <SparkLine color={trendColors[trend]} data={data} />
        </Stack>
      </CardContent>
    </Card>
  )
}
