import http from "node:http"
import { serveStatic } from "./utils/serveStatic.js"
import { handlePrice, handlePost } from "./handlers/routeHandlers.js"

const PORT = process.env.PORT || 8000
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
    const pathname = req.url.split("?")[0]

    if (pathname === "/api/price" && req.method === "GET") {
        return handlePrice(req, res)
    }

    if (pathname === "/api/invest" && req.method === "POST") {
        return await handlePost(req, res)
    }

    return await serveStatic(req, res, __dirname)
})

server.listen(PORT, () => console.log(`server listening on: http://localhost:${PORT}`))
