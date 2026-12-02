import fs from 'node:fs/promises'
import path from 'node:path'

const DATA_PATH = path.join(import.meta.dirname, '..', 'data', 'data.json')

export async function getData() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    console.error(err)
    return []
  }
}
