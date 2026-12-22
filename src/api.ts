import { factory } from "./factory"
import { env } from "cloudflare:workers"
import { handler } from "stateless-bot/hono"
import { bot } from "./bot"

// user-agent: Discord-Interactions/1.0 (+https://discord.com)

export const apiRoute = factory
  .createApp()
  .get("/hello", (c) => {
    return c.text("Hello API!")
  })
  .get("/interactions", (c) => {
    return c.text("Method not allowed", 405)
  })
  .post(
    "/interactions",
    handler(bot, {
      publicKey: env.DISCORD_PUBLIC_KEY,
    })
  )
