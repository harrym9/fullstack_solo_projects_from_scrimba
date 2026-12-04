import path from "node:path"
import fs from "node:fs/promises"
import { getMimeType } from "./getMimeType.js"
import { sendResponse } from "./sendResponse.js"

export async function serveStatic(req, res, baseDir) {

    const fileName = req.url === "/" ? "index.html" : req.url
    const publicPath = path.join(baseDir, "public", fileName)
    const ext = getMimeType(path.extname(publicPath))

    try {
        const content = await fs.readFile(publicPath)
        sendResponse(res, 200, ext, content)
    }
    catch (err) {
        if (err.code === "ENOENT") {
            const content = path.join(baseDir, "404.html")
            return sendResponse(res, 404, "text/html", content)
        }
        else {
            return sendResponse(
                res,
                500,
                " text/html",
                `<html><h1>Something went wrong! Error is: ${err}</h1></html>`
            )
        }
    }

}

