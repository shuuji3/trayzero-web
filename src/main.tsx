import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DataDropZone } from './components/DataDropZone'
import { DataProvider } from './data/DataProvider'
import { routeTree } from './routeTree.gen'
import { theme } from './theme'
import './index.css'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('root')!

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <DataProvider>
        <DataDropZone>
          <RouterProvider router={router} />
        </DataDropZone>
      </DataProvider>
    </ThemeProvider>
  </StrictMode>,
)
