// oxlint-disable-next-line import/no-unassigned-import
import "@discordjs/rest"
import type { RequestData } from "@discordjs/rest"
import { Routes } from "discord-api-types/v10"
import type {
  RESTPostAPICurrentUserCreateDMChannelResult,
  RESTPostAPICurrentUserCreateDMChannelJSONBody,
  RESTPostAPIChannelMessageResult,
  RESTPostAPIChannelMessageJSONBody,
} from "discord-api-types/v10"

declare module "@discordjs/rest" {
  interface REST {
    post(
      fullRoute: "/users/@me/channels",
      options: Omit<RequestData, "body"> & {
        body: RESTPostAPICurrentUserCreateDMChannelJSONBody
      }
    ): Promise<RESTPostAPICurrentUserCreateDMChannelResult>

    post(
      fullRoute: `/channels/${string}/messages`,
      options: Omit<RequestData, "body"> & {
        body: RESTPostAPIChannelMessageJSONBody
      }
    ): Promise<RESTPostAPIChannelMessageResult>
  }
}
