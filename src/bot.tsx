/** @jsxImportSource stateless-bot */

import { env } from "cloudflare:workers"
import { defineAction, defineCommand, StatelessBot, type Context } from "stateless-bot"
import { exports } from "cloudflare:workers"
import type { EC2Params } from "./workflows/ec2Workflow"
import type {
  APIApplicationCommandInteraction,
  APIMessageComponentInteraction,
} from "discord-api-types/v10"

export const pingCommand = defineCommand("ping", async () => {
  return (
    <message>
      <container>
        <text-display>Pong!</text-display>
      </container>
    </message>
  )
})

async function deferWorkflow(
  ctx: Context<APIApplicationCommandInteraction | APIMessageComponentInteraction>
) {
  await exports.EC2Workflow.create({
    params: {
      ctx: ctx.serialize(),
    } satisfies EC2Params,
  })
  return ctx.defer()
}

export const startCommand = defineCommand("start", deferWorkflow)
export const statusCommand = defineCommand("status", deferWorkflow)
export const startAction = defineAction("start", deferWorkflow)
export const statusAction = defineAction("status", deferWorkflow)

export const bot = new StatelessBot(
  [pingCommand, startCommand, statusCommand, startAction, statusAction],
  {
    token: env.DISCORD_TOKEN,
  }
)
