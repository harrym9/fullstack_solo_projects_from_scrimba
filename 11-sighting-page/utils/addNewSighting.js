import path from 'node:path'
import fs from 'node:fs/promises'
import { getData } from './getData.js'

const DATA_PATH = path.join(import.meta.dirname, '..', 'data', 'data.json')

export async function addNewSighting(newSighting) {
  const sightings = await getData()
  sightings.push(newSighting)
  await fs.writeFile(DATA_PATH, JSON.stringify(sightings, null, 2), 'utf8')
}
