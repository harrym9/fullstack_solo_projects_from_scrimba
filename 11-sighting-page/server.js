import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handleGet, handlePost, handleNews } from './handlers/routeHandlers.js'
import { sendResponse } from './utils/sendResponse.js'

const PORT = process.env.PORT || 8000
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
  const pathname = req.url.split('?')[0]

  if (pathname === '/api') {
    if (req.method === 'GET') {
      return await handleGet(res)
    }
    if (req.method === 'POST') {
      return await handlePost(req, res)
    }
    return sendResponse(res, 405, 'application/json', JSON.stringify({ error: 'Method not allowed' }))
  }

  if (pathname === '/api/news') {
    if (req.method === 'GET') {
      return await handleNews(req, res)
    }
    return sendResponse(res, 405, 'application/json', JSON.stringify({ error: 'Method not allowed' }))
  }

  if (!pathname.startsWith('/api')) {
    return await serveStatic(req, res, __dirname)
  }

  return sendResponse(res, 404, 'application/json', JSON.stringify({ error: 'Not found' }))
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))
