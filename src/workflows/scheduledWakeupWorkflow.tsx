/** @jsxImportSource stateless-bot */
/* oxlint-disable jsx_a11y/control-has-associated-label */

import { WorkflowEntrypoint, WorkflowStep, type WorkflowEvent } from "cloudflare:workers"
import { REST } from "@discordjs/rest"
import { Routes, type RESTPostAPIChannelMessageJSONBody } from "discord-api-types/v10"
import { getInstanceStatus, startInstanceStatus } from "../feature"
import { EC2Message } from "../components"
import { toMessage } from "stateless-bot"

interface ScheduledWakeupParams {}
export class ScheduledWakeupWorkflow extends WorkflowEntrypoint<Env, ScheduledWakeupParams> {
  async run(_: WorkflowEvent<ScheduledWakeupParams>, step: WorkflowStep) {
    console.log("Starting scheduled wakeup workflow")

    const instanceId = await step.do("get instanceId", () => this.env.EC2_BOT.get("instanceId"))
    if (!instanceId) {
      console.warn("Instance ID not found")
      return
    }

    const status = await step.do("get ec2 instance status", () => getInstanceStatus(instanceId))
    if (status.state !== "stopped") {
      console.warn(`Instance ${instanceId} is not stopped, current state: ${status.state}`)
      return
    }

    const wakeupResult = await step.do("start ec2 instance", () => startInstanceStatus(instanceId))

    const discordUserId = await step.do("get discordUserId", () =>
      this.env.EC2_BOT.get("discordUserId")
    )
    if (!discordUserId) {
      console.warn("Discord user ID not found")
      return
    }

    const dmChannel = await step.do("get dm channel", async () => {
      const rest = new REST({ version: "10" }).setToken(this.env.DISCORD_TOKEN)
      return await rest.post(Routes.userChannels(), {
        body: {
          recipient_id: discordUserId,
        },
      })
    })

    await step.do("notify", async () => {
      const rest = new REST({ version: "10" }).setToken(this.env.DISCORD_TOKEN)
      return await rest.post(Routes.channelMessages(dmChannel.id), {
        // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unnecessary-type-assertion
        body: toMessage(
          <EC2Message result={wakeupResult} timestamp={Math.floor(Date.now() / 1000)} />
        ) as RESTPostAPIChannelMessageJSONBody,
      })
    })
  }
}
