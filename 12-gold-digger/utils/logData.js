import path from "node:path"
import fs from "node:fs/promises"

const FILE_PATH = path.join(import.meta.dirname, "..", "data", "data_log.json")

export async function logData(data) {
    try {
        let logs = []
        try {
            const oldContent = await fs.readFile(FILE_PATH, "utf8")
            logs = oldContent.trim() ? JSON.parse(oldContent) : []
        } catch (readErr) {
            if (readErr.code !== "ENOENT") {
                throw readErr
            }
        }

        logs.push(data)
        await fs.mkdir(path.dirname(FILE_PATH), { recursive: true })
        await fs.writeFile(FILE_PATH, JSON.stringify(logs, null, 2), "utf8")
    } catch (err) {
        console.error("Failed to log investment:", err)
    }
}
