import { devtools } from '@tanstack/devtools-vite'
import { defineConfig } from 'vite-plus'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'

const config = defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  lint: {},
  fmt: {
    semi: false,
    singleQuote: true,
    trailingComma: 'all',
    printWidth: 80,
    sortPackageJson: false,
    ignorePatterns: [
      'package-lock.json',
      'pnpm-lock.yaml',
      'yarn.lock',
      'node_modules',
      '.DS_Store',
      'dist',
      'dist-ssr',
      '*.local',
      '.env',
      '.nitro',
      '.tanstack',
      '.wrangler',
      '.output',
      '.vinxi',
      '__unconfig*',
    ],
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      spa: {
        enabled: true,
      },
    }),
    viteReact({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
})

export default config
