import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

interface ChartPlaceholderProps {
  title: string
  height?: number
  label?: string
}

/**
 * Card shell standing in for the template's chart cards, which depend on
 * packages from `@mui/x-*` and are intentionally not used.
 */
export const ChartPlaceholder = ({
  title,
  height = 240,
  label = 'Chart placeholder',
}: ChartPlaceholderProps) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardContent sx={{ minHeight: height }}>
      <Typography component="h3" variant="subtitle2" gutterBottom>
        {title}
      </Typography>
      <Box
        sx={{
          mt: 2,
          height: height - 72,
          borderRadius: 1,
          border: '1px dashed',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
      </Box>
    </CardContent>
  </Card>
)
