import { createFactory } from "hono/factory"
import type {
  APIApplicationCommandInteraction,
  APIMessageComponentInteraction,
  APIModalSubmitInteraction,
  APIPingInteraction,
} from "discord-api-types/v10"

export const factory = createFactory<{
  Bindings: Env
  Variables: {
    interactionsBody?:
      | APIPingInteraction
      | APIApplicationCommandInteraction
      | APIMessageComponentInteraction
      | APIModalSubmitInteraction
  }
}>()
