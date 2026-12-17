import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { useRef, type ChangeEvent } from 'react'
import { useTrayzero } from '../data/store'

const accept = '.json,application/json'

const useExportPicker = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const { loadFile } = useTrayzero()

  const open = () => inputRef.current?.click()

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // reset so picking the same file again still fires a change event
    event.target.value = ''
    if (file) {
      void loadFile(file)
    }
  }

  const input = <input ref={inputRef} type="file" accept={accept} hidden onChange={onChange} />

  return { open, input }
}

/** Labelled button that opens a file picker for a Trayzero json export. */
export const DataUploadButton = () => {
  const { open, input } = useExportPicker()

  return (
    <>
      <Button
        size="small"
        variant="outlined"
        startIcon={<UploadFileRoundedIcon />}
        onClick={open}
      >
        Load JSON
      </Button>
      {input}
    </>
  )
}

/** Icon-only variant for the mobile app bar. */
export const DataUploadIconButton = () => {
  const { open, input } = useExportPicker()

  return (
    <>
      <Tooltip title="Load JSON export">
        <IconButton size="small" aria-label="Load JSON export" onClick={open}>
          <UploadFileRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      {input}
    </>
  )
}
