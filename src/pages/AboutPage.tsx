import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

export const AboutPage = () => (
  <Box>
    <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
      About
    </Typography>
    <Grid container spacing={2} columns={12}>
      <Grid size={{ xs: 12, md: 8 }}>
        <Card variant="outlined">
          <CardContent>
            <Typography component="h3" variant="subtitle2" gutterBottom>
              trayzero-web
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              React single page application scaffolded with Vite+, TanStack Router, and Material UI.
              Theme tokens and component styling follow the Material UI dashboard template.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <Typography component="h3" variant="subtitle2" gutterBottom>
              Stack
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              React 19, TypeScript, Vite+, Material UI 9.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </Box>
)
