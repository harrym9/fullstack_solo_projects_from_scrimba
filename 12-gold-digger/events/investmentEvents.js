import { EventEmitter } from "node:events"
import { logData } from "../utils/logData.js"

export const investmentEvents = new EventEmitter()

investmentEvents.on("investment-made", logData)
