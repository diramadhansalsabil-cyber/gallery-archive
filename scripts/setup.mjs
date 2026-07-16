import { existsSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function run(cmd, args, cwd) {
  console.log(`→ ${cmd} ${args.join(' ')}`)
  const result = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: true })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

const backendEnv = join(root, 'backend', '.env')
const backendExample = join(root, 'backend', '.env.example')
if (!existsSync(backendEnv) && existsSync(backendExample)) {
  copyFileSync(backendExample, backendEnv)
  console.log('✓ Created backend/.env from .env.example')
}

const frontendEnv = join(root, 'frontend', '.env')
const frontendExample = join(root, 'frontend', '.env.example')
if (!existsSync(frontendEnv) && existsSync(frontendExample)) {
  copyFileSync(frontendExample, frontendEnv)
  console.log('✓ Created frontend/.env from .env.example')
}

run('composer', ['install'], join(root, 'backend'))
run('php', ['artisan', 'key:generate', '--force'], join(root, 'backend'))
run('npm', ['install'], join(root, 'frontend'))

console.log('')
console.log('Setup selesai.')
console.log('1. Isi kredensial Neon di backend/.env (atau pakai sqlite lokal)')
console.log('2. php backend/artisan migrate --seed')
console.log('3. npm run build:app   (satu URL) ATAU npm run dev + npm run dev:api')
