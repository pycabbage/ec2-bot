import { commands } from "./index.ts"

const token = process.env.DISCORD_TOKEN
const applicationId = process.env.DISCORD_APPLICATION_ID
if (!token || !applicationId) {
  throw new Error("Missing DISCORD_TOKEN or DISCORD_APPLICATION_ID")
}
const url = `https://discord.com/api/v10/applications/${applicationId}/commands`

const response = await fetch(url, {
  method: "PUT",
  headers: {
    Authorization: `Bot ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(commands),
})
if (!response.ok) {
  console.error("Failed to unregister commands:", await response.json())
}
console.log("Successfully registered commands : ", await response.json())
