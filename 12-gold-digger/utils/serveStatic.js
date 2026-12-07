import path from "node:path"
import fs from "node:fs/promises"
import { getMimeType } from "./getMimeType.js"
import { sendResponse } from "./sendResponse.js"

export async function serveStatic(req, res, dirname) {

    const baseDir = path.join(dirname, "public")
    const filePath = path.join(
        baseDir,
        req.url === "/" ? "index.html" : req.url)

    try {
        const content = await fs.readFile(filePath)
        const ext = getMimeType(path.extname(filePath))
        sendResponse(res, 200, ext, content)
    } catch (err) {
        if (err.code === "ENOENT") {
            const content = await fs.readFile(path.join(baseDir, "404.html"))
            sendResponse(res, 404, "text/html", content)
        } else {
            sendResponse(res, 500, "text/html", `<html><h1>Server Error: ${err.code}</h1></html>`)
        }
    }

}
