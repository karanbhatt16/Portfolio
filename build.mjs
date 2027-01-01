import { copyFile, cp, mkdir, readdir, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'

const root = process.cwd()
const distDir = join(root, 'dist')

await rm(distDir, { recursive: true, force: true })
await mkdir(distDir, { recursive: true })

const entries = await readdir(root)
const staticFiles = entries.filter((name) =>
  /^(?:index\.html|mark\.svg|[\w-]+\.(?:css|js))$/.test(name),
)

await Promise.all(staticFiles.map((file) => copyFile(join(root, file), join(distDir, file))))

const publicAssets = join(root, 'public', 'assets')
try {
  const info = await stat(publicAssets)
  if (info.isDirectory()) {
    await cp(publicAssets, join(distDir, 'assets'), { recursive: true })
  }
} catch {
  // No public/assets directory present.
}

console.log(`Built static site to dist/ (${staticFiles.length} root files)`)
