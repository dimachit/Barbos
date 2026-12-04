// `npm run local`: preview the whole site on this computer with nothing but Node.js.
// First run creates .env (SQLite file database + random secret), loads sample
// content, prints the Command Center login, then starts the site.
import { spawnSync, spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envFile = path.join(root, '.env')
const dbFile = path.join(root, 'local.db')

const [major] = process.versions.node.split('.').map(Number)
if (major < 22) {
  console.error(`Node.js 22 or newer is needed (you have ${process.versions.node}). Get the LTS from https://nodejs.org`)
  process.exit(1)
}

if (!existsSync(envFile)) {
  writeFileSync(envFile, `DATABASE_URL=file:./local.db\nPAYLOAD_SECRET=${randomBytes(32).toString('hex')}\n`)
  console.log('Created .env for local preview.')
} else if (!/^DATABASE_URL=file:/m.test(readFileSync(envFile, 'utf8'))) {
  console.log('Note: .env points at a real database server, not the local preview file. Using it as is.')
}

const env = { ...process.env, NODE_OPTIONS: '--no-deprecation' }
const bin = (pkg, rel) => {
  const file = path.join(root, 'node_modules', pkg, rel)
  if (!existsSync(file)) {
    console.error('Dependencies are missing. Run npm install first.')
    process.exit(1)
  }
  return file
}

if (!existsSync(dbFile) && /^DATABASE_URL=file:/m.test(readFileSync(envFile, 'utf8'))) {
  const email = 'admin@local.test'
  const password = randomBytes(9).toString('base64url')
  console.log('Setting up the local database with sample content...')
  const seed = spawnSync(process.execPath, [bin('payload', 'bin.js'), 'run', 'src/seed.ts'], {
    cwd: root,
    stdio: 'inherit',
    env: { ...env, SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: `${password}-local` },
  })
  if (seed.status !== 0) {
    console.error('Setup failed. Delete local.db and try again.')
    process.exit(1)
  }
  console.log(`
  ┌──────────────────────────────────────────────────────────┐
    Command Center login (save it, it is shown only once):
      email:     ${email}
      password:  ${password}-local
    Lost it? Delete app/local.db and run npm run local again.
  └──────────────────────────────────────────────────────────┘`)
}

console.log('\nStarting... open http://localhost:3000 (Command Center: http://localhost:3000/studio)\n')
const dev = spawn(process.execPath, [bin('next', 'dist/bin/next'), 'dev'], { cwd: root, stdio: 'inherit', env })
dev.on('exit', (code) => process.exit(code ?? 0))
