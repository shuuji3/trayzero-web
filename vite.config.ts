import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig, lazyPlugins } from 'vite-plus'
import type { Plugin } from 'vite-plus'

const VIRTUAL_ID = 'virtual:trayzero-data'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

// backup exports are named `...-<timestamp>Z-<hash>.json`; the timestamp is the only ordering key
const timestampOf = (fileName: string) => fileName.match(/-(\d{8}T\d+Z)-/)?.[1] ?? ''

// every collection must be present so the app can run without a real export
const emptyExport = JSON.stringify({
  version: 0,
  exportedAt: '',
  contexts: [],
  areas: [],
  projects: [],
  projectSections: [],
  referenceSections: [],
  tags: [],
  items: [],
  attachments: [],
  reviews: [],
})

const pickLatestDataFile = (directory: string) => {
  const names = readdirSync(directory).filter((name) => name.endsWith('.json'))
  return names.toSorted((a, b) => timestampOf(b).localeCompare(timestampOf(a)))[0]
}

/**
 * exposes the newest json export in `data/` as `virtual:trayzero-data`
 * and reloads the page when a newer export lands while the dev server runs.
 * an absent or empty `data/` yields an empty export instead of failing the build.
 */
const trayzeroData = (): Plugin => {
  let dataDirectory = ''

  return {
    name: 'trayzero-data',
    configResolved(config) {
      const path = join(config.root, 'data')
      dataDirectory = existsSync(path) ? realpathSync(path) : ''
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_ID
      }
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return
      }
      const fileName = dataDirectory ? pickLatestDataFile(dataDirectory) : undefined
      if (fileName === undefined) {
        return `export const dataFileName = null\nexport const hasExport = false\nexport default ${emptyExport}`
      }
      const filePath = join(dataDirectory, fileName)
      const raw = readFileSync(filePath, 'utf8')
      JSON.parse(raw)
      this.addWatchFile(filePath)
      return `export const dataFileName = ${JSON.stringify(fileName)}\nexport const hasExport = true\nexport default ${raw}`
    },
    configureServer(server) {
      if (!dataDirectory) {
        return
      }
      const isDataFile = (path: string) => path.startsWith(dataDirectory) && path.endsWith('.json')
      const reload = (path: string) => {
        if (!isDataFile(path)) {
          return
        }
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) {
          server.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.add(dataDirectory)
      server.watcher.on('add', reload)
      server.watcher.on('change', reload)
      server.watcher.on('unlink', reload)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  fmt: {
    semi: false,
    singleQuote: true,
  },
  lint: {
    ignorePatterns: ['.research/**'],
    plugins: ['react', 'typescript', 'oxc'],
    rules: {
      'react/rules-of-hooks': 'error',
      'react/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
        },
      ],
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
    ],
  },
  plugins: lazyPlugins(() => [
    trayzeroData(),
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      devOptions: {
        enabled: true,
      },
      // the manifest is a real static file in public/ so any server returns json
      manifest: false,
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
      },
    }),
  ]),
  // the site is served through the cloudflare tunnel at this hostname
  server: {
    allowedHosts: ['trayzero.shuuji3.xyz'],
  },
})
