import { bindings, exports, defineConfig, type WorkerConfig } from "cf/config"
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" }

export default defineConfig({
  worker: {
    name: "ec2bot",
    compatibilityDate: "2026-12-08",
    entrypoint,
    env: {
      DISCORD_PUBLIC_KEY: bindings.secret(),
      DISCORD_TOKEN: bindings.secret(),
      AWS_ACCESS_KEY_ID: bindings.secret(),
      AWS_SECRET_ACCESS_KEY: bindings.secret(),
      EC2_BOT: bindings.kv(),
    },
    exports: {
      EC2Workflow: exports.workflow({
        name: "ec2workflow",
      }),
      ScheduledWakeupWorkflow: exports.workflow({
        name: "scheduledWakeupWorkflow",
      }),
    },
    triggers: [
      {
        type: "scheduled",
        schedule: "0 0 * * 2-6", // 平日朝9:00(JST)
      },
    ],
    cache: {
      enabled: true,
    },
    observability: {
      enabled: true,
      issues: {
        enabled: true,
      },
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
      },
    },
  } satisfies WorkerConfig,
})
