import GitHubIcon from '@mui/icons-material/GitHub'
import Link from '@mui/material/Link'

/**
 * Plain link to the source repository.
 * Uses the theme's `MuiLink` styling for color and weight; only the theme's
 * decorative `::before` underline is suppressed, since this sits in the footer.
 */
export const RepoLink = () => (
  <Link
    href="https://github.com/shuuji3/trayzero-web"
    target="_blank"
    rel="noreferrer"
    variant="body2"
    sx={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.75,
      '&::before': { content: 'none' },
    }}
  >
    <GitHubIcon sx={{ fontSize: 18 }} />
    Source on GitHub
  </Link>
)
