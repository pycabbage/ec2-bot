import { createRequestHandler, RouterContextProvider } from "react-router"
import { cloudflareContext } from "~/context"
import { factory } from "./factory"
import { apiRoute } from "./api"
import { logger } from "hono/logger"
import { exports } from "cloudflare:workers"

const requestHandler = createRequestHandler(
  async () => import("virtual:react-router/server-build"),
  import.meta.env.MODE
)

const app = factory
  .createApp()
  .use(logger())
  .route("/api", apiRoute)
  .all("*", async (c) => {
    const context = new RouterContextProvider()
    context.set(cloudflareContext, {
      env: c.env,
      // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
      ctx: c.executionCtx as ExecutionContext,
    })
    return requestHandler(c.req.raw, context)
  })

export default {
  fetch: app.fetch,
  async scheduled() {
    await exports.ScheduledWakeupWorkflow.create()
  },
} satisfies ExportedHandler<Env>
export type AppType = typeof app
export { EC2Workflow } from "./workflows/ec2Workflow"
export { ScheduledWakeupWorkflow } from "./workflows/scheduledWakeupWorkflow"
