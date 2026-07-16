import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const frontendDir = join(root, 'frontend')
const distDir = join(frontendDir, 'dist')
const publicDir = join(root, 'backend', 'public')
const assetsDir = join(publicDir, 'assets')
const spaHtml = join(publicDir, 'spa.html')

console.log('→ Building frontend for unified deploy (API: /api)...')

const env = {
  ...process.env,
  VITE_API_URL: process.env.VITE_API_URL || '/api',
  VITE_APP_NAME: process.env.VITE_APP_NAME || 'Gallery Archive',
  VITE_PUBLIC_URL: process.env.VITE_PUBLIC_URL || '',
}

const build = spawnSync('npm', ['run', 'build'], {
  cwd: frontendDir,
  env,
  stdio: 'inherit',
  shell: true,
})

if (build.status !== 0) {
  console.error('Frontend build failed.')
  process.exit(build.status ?? 1)
}

if (!existsSync(distDir)) {
  console.error('dist/ not found after build.')
  process.exit(1)
}

console.log('→ Copying assets into backend/public ...')

if (existsSync(assetsDir)) {
  rmSync(assetsDir, { recursive: true, force: true })
}
mkdirSync(assetsDir, { recursive: true })

const distAssets = join(distDir, 'assets')
if (existsSync(distAssets)) {
  cpSync(distAssets, assetsDir, { recursive: true })
}

const favicon = join(distDir, 'favicon.svg')
if (existsSync(favicon)) {
  cpSync(favicon, join(publicDir, 'favicon.svg'))
}

const indexHtml = readFileSync(join(distDir, 'index.html'), 'utf8')
writeFileSync(spaHtml, indexHtml)

console.log('✓ Unified app ready.')
console.log('  SPA: backend/public/spa.html')
console.log('  Assets: backend/public/assets/')
console.log('  Run: php backend/artisan serve')
console.log('  Then open: http://127.0.0.1:8000')
