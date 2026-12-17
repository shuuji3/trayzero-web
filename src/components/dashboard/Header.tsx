import Stack from '@mui/material/Stack'
import { DataUploadButton } from '../DataUploadButton'
import { ColorModeIconDropdown } from './ColorModeIconDropdown'
import { SearchField } from '../SearchField'

/** Desktop top row: search, read-only marker, and theme toggle. */
export const Header = () => (
  <Stack
    direction="row"
    sx={{
      display: { xs: 'none', md: 'flex' },
      width: '100%',
      alignItems: 'center',
      justifyContent: 'flex-end',
      maxWidth: { sm: '100%', md: '1200px' },
      pt: 1.5,
      gap: 1,
    }}
  >
    <SearchField />
    <DataUploadButton />
    <ColorModeIconDropdown />
  </Stack>
)
