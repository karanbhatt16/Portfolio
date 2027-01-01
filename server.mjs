import { createServer } from 'node:http'
import { access, readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
}

const allowedFilePattern =
  /^(?:index\.html|mark\.svg|[\w-]+\.(?:css|js)|images\/[\w-]+\.webp|fonts\/[\w-]+\.woff2|assets\/aistudio\/[\w.-]+\.pdf)$/

const rootDir = process.cwd()
const distDir = join(rootDir, 'dist')

async function resolveBaseDir() {
  if (process.env.NODE_ENV === 'production') {
    try {
      await access(join(distDir, 'index.html'))
      return distDir
    } catch {
      return rootDir
    }
  }
  return rootDir
}

const baseDir = await resolveBaseDir()
const port = Number(process.env.PORT || 3000)
const host = '0.0.0.0'

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    res.end()
    return
  }

  let pathname = '/'
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname
  } catch {
    res.writeHead(400)
    res.end()
    return
  }

  const file = pathname === '/' ? 'index.html' : pathname.slice(1)
  if (!allowedFilePattern.test(file)) {
    const cleanRoute = pathname.replace(/^\/+|\/+$/g, '').toLowerCase()
    if (!cleanRoute.includes('.') && /^[a-z0-9_-]+$/.test(cleanRoute)) {
      const target = cleanRoute === 'home' ? '/' : `/#${cleanRoute}`
      res.writeHead(302, { Location: target })
      res.end()
      return
    }
    res.writeHead(404)
    res.end()
    return
  }

  const diskPath =
    baseDir === rootDir && file.startsWith('assets/')
      ? join(rootDir, 'public', file)
      : join(baseDir, file)

  try {
    const data = await readFile(diskPath)
    res.writeHead(200, {
      'Content-Type': contentTypes[extname(file)] || 'application/octet-stream',
      'Content-Length': data.byteLength,
    })
    if (req.method === 'HEAD') {
      res.end()
    } else {
      res.end(data)
    }
  } catch {
    res.writeHead(404)
    res.end()
  }
})

server.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}/`)
})
