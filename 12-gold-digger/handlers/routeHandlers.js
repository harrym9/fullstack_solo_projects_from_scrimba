import { getGoldPrice } from "../utils/getGoldPrice.js"
import { sendResponse } from "../utils/sendResponse.js"
import { investmentEvents } from "../events/investmentEvents.js"

export function handlePrice(req, res) {
    res.statusCode = 200
    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    const sendPrice = () => {
        const newPrice = getGoldPrice()
        res.write(`data: ${JSON.stringify({ event: "price-update", price: newPrice })}\n\n`)
    }

    sendPrice()
    const intervalId = setInterval(sendPrice, 3000)

    req.on("close", () => clearInterval(intervalId))
}

export async function handlePost(req, res) {
    let body = ""
    for await (const chunk of req) {
        body += chunk
    }

    try {
        const parsed = JSON.parse(body)
        const amount = Number(parsed.amount)
        const price = Number(parsed.price)

        if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(price) || price <= 0) {
            return sendResponse(
                res,
                400,
                "application/json",
                JSON.stringify({ error: "Invalid amount or price" })
            )
        }

        const ounces = (amount / price).toFixed(2)

        investmentEvents.emit("investment-made", {
            timestamp: new Date().toISOString(),
            amount,
            price,
            ounces
        })

        sendResponse(res, 201, "application/json", JSON.stringify(ounces))
    } catch (err) {
        sendResponse(res, 400, "application/json", JSON.stringify({ error: err.message }))
    }
}
