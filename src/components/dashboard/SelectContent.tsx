import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded'
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded'
import SmartphoneRoundedIcon from '@mui/icons-material/SmartphoneRounded'
import MuiAvatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import ListSubheader from '@mui/material/ListSubheader'
import MenuItem from '@mui/material/MenuItem'
import Select, { selectClasses } from '@mui/material/Select'
import { styled } from '@mui/material/styles'
import { useState } from 'react'
import type { SelectChangeEvent } from '@mui/material/Select'

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  color: (theme.vars || theme).palette.text.secondary,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}))

/** Workspace selector in the sidebar brand row. */
export const SelectContent = () => {
  const [workspace, setWorkspace] = useState('')

  const handleChange = (event: SelectChangeEvent) => {
    setWorkspace(event.target.value)
  }

  return (
    <Select
      labelId="workspace-select"
      id="workspace-select"
      value={workspace}
      onChange={handleChange}
      displayEmpty
      inputProps={{ 'aria-label': 'Select workspace' }}
      fullWidth
      sx={{
        maxHeight: 56,
        width: 215,
        '&.MuiList-root': {
          p: '8px',
        },
        [`& .${selectClasses.select}`]: {
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          pl: 1,
        },
      }}
    >
      <ListSubheader sx={{ pt: 0 }}>Production</ListSubheader>
      <MenuItem value="">
        <ListItemAvatar sx={{ minWidth: 0, mr: 1.5 }}>
          <Avatar alt="trayzero web">
            <DevicesRoundedIcon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="trayzero-web" secondary="Web app" />
      </MenuItem>
      <MenuItem value={10}>
        <ListItemAvatar sx={{ minWidth: 0, mr: 1.5 }}>
          <Avatar alt="trayzero app">
            <SmartphoneRoundedIcon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="trayzero-app" secondary="Mobile application" />
      </MenuItem>
      <ListSubheader>Development</ListSubheader>
      <MenuItem value={20}>
        <ListItemAvatar sx={{ minWidth: 0, mr: 1.5 }}>
          <Avatar alt="trayzero admin">
            <ConstructionRoundedIcon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="trayzero-admin" secondary="Web app" />
      </MenuItem>
      <Divider sx={{ mx: -1 }} />
      <MenuItem value={30}>
        <ListItemIcon>
          <AddRoundedIcon />
        </ListItemIcon>
        <ListItemText primary="Add product" secondary="Web app" />
      </MenuItem>
    </Select>
  )
}
