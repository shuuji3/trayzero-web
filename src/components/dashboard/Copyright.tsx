import Typography from '@mui/material/Typography'

// computed once at module scope: calling Date during render trips react/purity
const year = new Date().getFullYear()

/** Centered footer notice. */
export const Copyright = () => (
  <Typography variant="body2" align="center" sx={{ color: 'text.secondary', my: 4 }}>
    {`Copyright © trayzero ${year}.`}
  </Typography>
)
