const eventSource = new EventSource("/api/price")

const currencyLiveEl = document.getElementById("price-display")

eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    const price = data.price
    currencyLiveEl.textContent = `${price}`
}

eventSource.onerror = () => {
    console.log("Connection lost. Attempting to reconnect...")
}
