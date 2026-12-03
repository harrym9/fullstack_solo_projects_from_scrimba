import path from "node:path"
import fs from "node:fs/promises"
import { getMimeType } from "./getMimeType.js"
import { sendResponse } from "./sendResponse.js"

export async function serveStatic(req, res, baseDir) {
    const fileName = req.url === "/" ? "index.html" : req.url
    const publicPath = path.join(baseDir, "public", fileName)
    const ext = getMimeType(path.extname(publicPath))
    const content = await fs.readFile(publicPath)
    try {
        sendResponse(res, 200, ext, content)
    } catch (err) {
        if (err.code === "ENOENT") {
            const content = await fs.readFile(baseDir, "404.html")
            sendResponse(res, 200, "text/html", content)
        }
        else {
            sendResponse(res, 505, "text/html", `Something went wrong! Error is: ${err} `)
        }
    }
}

