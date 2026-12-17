import GitHubIcon from '@mui/icons-material/GitHub'
import Typography from '@mui/material/Typography'

/** Plain text link to the source repository. */
export const RepoLink = () => (
  <Typography
    component="a"
    href="https://github.com/shuuji3/trayzero-web"
    target="_blank"
    rel="noreferrer"
    variant="body2"
    color="text.primary"
    sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}
  >
    <GitHubIcon sx={{ fontSize: 18 }} />
    Source on GitHub
  </Typography>
)
