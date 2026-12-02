import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic(req, res, baseDir) {
  const publicDir = path.resolve(baseDir, 'public')
  const pathname = req.url.split('?')[0]
  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '')
  const filePath = path.resolve(publicDir, relativePath)

  if (filePath !== publicDir && !filePath.startsWith(publicDir + path.sep)) {
    return sendResponse(res, 403, 'text/html', '<html><h1>403 Forbidden</h1></html>')
  }

  const ext = path.extname(filePath)
  const contentType = getContentType(ext)

  try {
    const content = await fs.readFile(filePath)
    sendResponse(res, 200, contentType, content)
  } catch (err) {
    if (err.code === 'ENOENT') {
      const content = await fs.readFile(path.join(publicDir, '404.html'))
      sendResponse(res, 404, 'text/html', content)
    } else {
      sendResponse(res, 500, 'text/html', `<html><h1>Server Error: ${err.code}</h1></html>`)
    }
  }
}
