/** @jsxImportSource stateless-bot */
/* oxlint-disable jsx_a11y/control-has-associated-label */

import { WorkflowEntrypoint, WorkflowStep, type WorkflowEvent } from "cloudflare:workers"
import {
  InteractionType,
  type APIApplicationCommandInteraction,
  type APIMessageComponentInteraction,
} from "discord-api-types/v10"
import { restore, type ActionContext, type CommandContext, type Serialized } from "stateless-bot"
import { getInstanceStatus, startInstanceStatus } from "../feature"
import { EC2Message } from "../components"

export interface EC2Params {
  ctx: Serialized<CommandContext | ActionContext>
}

export class EC2Workflow extends WorkflowEntrypoint<Env, EC2Params> {
  async run(event: WorkflowEvent<EC2Params>, step: WorkflowStep) {
    const ctx = restore<APIApplicationCommandInteraction | APIMessageComponentInteraction>(
      event.payload.ctx,
      {
        token: this.env.DISCORD_TOKEN,
      }
    )

    const instanceId = await step.do("get instanceId", () => this.env.EC2_BOT.get("instanceId"))
    if (!instanceId) return

    const awsApiResult = await step.do("awsapi", async () => {
      switch (
        ctx.interaction.type === InteractionType.ApplicationCommand
          ? ctx.interaction.data.name
          : ctx.interaction.data.custom_id
      ) {
        case "start":
          return await startInstanceStatus(instanceId)
        case "status":
          return await getInstanceStatus(instanceId)
      }
    })

    await step.do("reply", () =>
      ctx.followup(<EC2Message result={awsApiResult} timestamp={Math.floor(Date.now() / 1000)} />)
    )
  }
}
