import http from "node:http"
import { serveStatic } from "./utils/serveStatic.js"

const PORT = 8000

const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
    return serveStatic(req, res, __dirname)
})

server.listen(PORT, console.log(`Server created at port http://localhost:${PORT}`))


/* function getGoldPrice() {
    const max = 3000
    const min = 2800
    let goldPrice = Number((Math.random() * (max - min) + min).toFixed(2))
    return goldPrice
} */
