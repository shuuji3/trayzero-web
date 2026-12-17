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

const pickLatestDataFile = (directory: string) => {
  const names = readdirSync(directory).filter((name) => name.endsWith('.json'))
  if (names.length === 0) {
    throw new Error(`no json export found in ${directory}`)
  }
  return names.toSorted((a, b) => timestampOf(b).localeCompare(timestampOf(a)))[0]
}

/**
 * exposes the newest json export in `data/` as `virtual:trayzero-data`
 * and reloads the page when a newer export lands while the dev server runs.
 */
const trayzeroData = (): Plugin => {
  let dataDirectory = ''

  return {
    name: 'trayzero-data',
    configResolved(config) {
      const path = join(config.root, 'data')
      if (!existsSync(path)) {
        throw new Error(`data directory not found at ${path}`)
      }
      dataDirectory = realpathSync(path)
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
      const fileName = pickLatestDataFile(dataDirectory)
      const filePath = join(dataDirectory, fileName)
      const raw = readFileSync(filePath, 'utf8')
      JSON.parse(raw)
      this.addWatchFile(filePath)
      return `export const dataFileName = ${JSON.stringify(fileName)}\nexport default ${raw}`
    },
    configureServer(server) {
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
      manifest: {
        name: 'Trayzero data',
        short_name: 'Trayzero',
        description: 'Browse the exported trayzero backup data',
        theme_color: '#0f7bf2',
        background_color: '#fafafa',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [{ src: '/app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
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
