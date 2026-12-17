import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Snackbar from '@mui/material/Snackbar'
import Typography from '@mui/material/Typography'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTrayzero } from '../data/store'

const hasFiles = (event: DragEvent) => Array.from(event.dataTransfer?.types ?? []).includes('Files')

/** Full-window drop target that loads a dropped Trayzero json export. */
export const DataDropZone = ({ children }: { children: ReactNode }) => {
  const { loadFile, error, dismissError } = useTrayzero()
  const [dragging, setDragging] = useState(false)
  // dragenter/dragleave fire for every child element, so only the outer depth counts
  const depth = useRef(0)

  useEffect(() => {
    const onDragEnter = (event: DragEvent) => {
      if (!hasFiles(event)) {
        return
      }
      depth.current += 1
      setDragging(true)
    }
    const onDragOver = (event: DragEvent) => {
      if (!hasFiles(event)) {
        return
      }
      // required for the browser to allow a drop instead of opening the file
      event.preventDefault()
    }
    const onDragLeave = (event: DragEvent) => {
      if (!hasFiles(event)) {
        return
      }
      depth.current = Math.max(0, depth.current - 1)
      if (depth.current === 0) {
        setDragging(false)
      }
    }
    const onDrop = (event: DragEvent) => {
      if (!hasFiles(event)) {
        return
      }
      event.preventDefault()
      depth.current = 0
      setDragging(false)
      const file = event.dataTransfer?.files[0]
      if (file) {
        void loadFile(file)
      }
    }

    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    return () => {
      window.removeEventListener('dragenter', onDragEnter)
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
    }
  }, [loadFile])

  return (
    <>
      {children}
      {dragging && (
        <Box
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: (theme) => theme.zIndex.modal + 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3,
            bgcolor: 'rgba(0, 0, 0, 0.55)',
            // the window listeners handle the drop; the overlay must not swallow it
            pointerEvents: 'none',
          }}
        >
          <Box
            sx={{
              border: '2px dashed',
              borderColor: 'primary.main',
              borderRadius: 3,
              p: { xs: 4, sm: 6 },
              textAlign: 'center',
              bgcolor: 'background.paper',
            }}
          >
            <Typography component="p" variant="h6">
              Drop Trayzero export
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Release the .json file to load it.
            </Typography>
          </Box>
        </Box>
      )}
      <Snackbar
        open={error !== null}
        autoHideDuration={8000}
        onClose={dismissError}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" onClose={dismissError} sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </>
  )
}
