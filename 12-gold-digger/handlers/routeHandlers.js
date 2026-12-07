import { getGoldPrice } from '../utils/getGoldPrice.js'

export function handlePrice(req, res) {

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")
    const intervalId = setInterval(() => {
        const newPrice = getGoldPrice()
        res.write(`data: ${JSON.stringify({ event: "price-update", price: newPrice })}\n\n`)
    }, 3000)

    req.on("close", () => clearInterval(intervalId))
}
