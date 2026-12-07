const eventSource = new EventSource("/api/price")
let price = 0

const currencyLiveEl = document.getElementById("price-display")
const connectionStatus = document.querySelector("#connection-status")
const investForm = document.getElementById("invest-form")
const dialogModal = document.querySelector(".outputs")
const investmentSummary = document.getElementById("investment-summary")

eventSource.onopen = () => {
    connectionStatus.textContent = "Live Price 🟢"
}

eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    price = data.price
    currencyLiveEl.textContent = price.toFixed(2)
}

eventSource.onerror = () => {
    connectionStatus.textContent = "Disconnected 🔴"
    console.log("Connection lost. Attempting to reconnect...")
}

investForm.addEventListener("submit", async (event) => {
    event.preventDefault()
    const investAmount = Number(document.getElementById("investment-amount").value)

    if (!price || !Number.isFinite(investAmount) || investAmount <= 0) {
        return
    }

    try {
        const response = await fetch("/api/invest", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                amount: investAmount,
                price
            })
        })

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`)
        }

        const ounces = await response.json()
        investmentSummary.textContent = `You just bought ${ounces} ounces (ozt) for £${investAmount.toFixed(2)}. You will receive documentation shortly.`
        dialogModal.showModal()
        investForm.reset()
    } catch (err) {
        console.error("Investment failed:", err)
    }
})

dialogModal.querySelector("button").addEventListener("click", () => {
    dialogModal.close()
})
