import { getData } from '../utils/getData.js'
import { sendResponse } from '../utils/sendResponse.js'
import { parseJSONBody } from '../utils/parseJSONBody.js'
import { addNewSighting } from '../utils/addNewSighting.js'
import { sanitizeInput } from '../utils/sanitizeInput.js'
import { sightingEvents } from '../events/sightingEvents.js'
import { stories } from '../data/stories.js'

export async function handleGet(res) {
  const data = await getData()
  sendResponse(res, 200, 'application/json', JSON.stringify(data))
}

export async function handlePost(req, res) {
  try {
    const parsedBody = await parseJSONBody(req)
    const sanitizedBody = sanitizeInput(parsedBody)
    await addNewSighting(sanitizedBody)
    sightingEvents.emit('sighting-added', sanitizedBody)
    sendResponse(res, 201, 'application/json', JSON.stringify(sanitizedBody))
  } catch (err) {
    sendResponse(res, 400, 'application/json', JSON.stringify({ error: err.message }))
  }
}

export async function handleNews(req, res) {
  res.statusCode = 200
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  const intervalId = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * stories.length)
    res.write(`data: ${JSON.stringify({ story: stories[randomIndex] })}\n\n`)
  }, 3000)

  req.on('close', () => {
    clearInterval(intervalId)
  })
}
