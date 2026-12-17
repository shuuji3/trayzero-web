import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { useSelectors } from '../data/store'

const routeApi = getRouteApi('/search')

export const SearchPage = () => {
  const navigate = useNavigate()
  const { searchItems } = useSelectors()
  const { q: query } = routeApi.useSearch()
  const results = searchItems(query)

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Search"
        description="Search titles, notes, projects, and contexts in the export."
      />

      <TextField
        autoFocus
        fullWidth
        placeholder="Search items…"
        value={query}
        onChange={(event) =>
          void navigate({ to: '/search', search: { q: event.target.value }, replace: true })
        }
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      {query.trim() ? (
        <Stack spacing={1}>
          <Typography variant="body2" color="text.secondary">
            {results.length} {results.length === 1 ? 'match' : 'matches'}
          </Typography>
          <ItemList
            items={results}
            emptyLabel="No items match this search."
            showStatus
            showProject
          />
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Type to search the newest export.
        </Typography>
      )}
    </Stack>
  )
}
