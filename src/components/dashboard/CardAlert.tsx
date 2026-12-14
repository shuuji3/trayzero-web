import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link } from '@tanstack/react-router'

/** Promo card shown under the sidebar navigation. */
export const CardAlert = () => (
  <Card variant="outlined" sx={{ m: 1.5, flexShrink: 0 }}>
    <CardContent>
      <AutoAwesomeRoundedIcon fontSize="small" />
      <Typography gutterBottom sx={{ fontWeight: 600 }}>
        Local workspace
      </Typography>
      <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
        Vite+, React, and Material UI are configured.
      </Typography>
      <Button variant="contained" size="small" fullWidth component={Link} to="/about">
        View details
      </Button>
    </CardContent>
  </Card>
)
