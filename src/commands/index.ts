import type { RESTPostAPIApplicationCommandsJSONBody } from "discord-api-types/v10"
import { pingCommand, startCommand, statusCommand } from "../bot"

export const commands = [
  {
    name: pingCommand.id,
    description: "Ping the bot",
  },
  {
    name: startCommand.id,
    description: "Start EC2 Instance",
  },
  {
    name: statusCommand.id,
    description: "Get EC2 Instance Status",
  },
] satisfies RESTPostAPIApplicationCommandsJSONBody[]
