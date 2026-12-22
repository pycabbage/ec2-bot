/** @jsxImportSource stateless-bot */
/* oxlint-disable jsx_a11y/control-has-associated-label */

import { ButtonStyle } from "discord-api-types/v10"
import { startAction, statusAction } from "./bot"

type EC2Result =
  | { name: string | undefined; state: string }
  | { instanceId: string | null; currentState: string; previousState: string }

const STATE_STYLE: Partial<Record<string, { color: number; emoji: string; label: string }>> = {
  running: { color: 0x57f287, emoji: "🟢", label: "Running" },
  pending: { color: 0xfee75c, emoji: "🟡", label: "Pending" },
  stopping: { color: 0xe67e22, emoji: "🟠", label: "Stopping" },
  "shutting-down": { color: 0xe67e22, emoji: "🟠", label: "Shutting Down" },
  stopped: { color: 0x99aab5, emoji: "⚫", label: "Stopped" },
  terminated: { color: 0xed4245, emoji: "🔴", label: "Terminated" },
}

function getStateStyle(state: string) {
  return STATE_STYLE[state] ?? { color: 0x5865f2, emoji: "⚪", label: state }
}

export function EC2Message({
  result,
  timestamp,
}: {
  result: EC2Result | undefined
  timestamp: number
}) {
  if (!result) {
    return (
      <message>
        <container accent_color={0xed4245}>
          <text-display>{"-# EC2 Instance\n### 🔴 Unknown Action"}</text-display>
        </container>
      </message>
    )
  }

  const isStart = "currentState" in result
  const state = isStart ? result.currentState : result.state
  const style = getStateStyle(state)
  const prev = isStart ? getStateStyle(result.previousState) : undefined
  const eyebrow = isStart ? "EC2 Instance · Start" : "EC2 Instance"
  const title = isStart ? "Start Requested" : result.name || "EC2 Instance"
  const body = prev
    ? `${prev.emoji} ${prev.label} → ${style.emoji} **${style.label}**`
    : `${style.emoji} **${style.label}**`
  const meta =
    isStart && result.instanceId
      ? `-# \`${result.instanceId}\` · <t:${timestamp}:R>`
      : `-# Updated <t:${timestamp}:R>`

  return (
    <message>
      <container accent_color={style.color}>
        <text-display>{`-# ${eyebrow}\n### ${title}\n${body}`}</text-display>
        <text-display>{meta}</text-display>
        <separator />
        <action-row>
          <button
            style={ButtonStyle.Success}
            label="Start"
            emoji={{ name: "🚀" }}
            disabled={state !== "stopped"}
            actionSetId={startAction.id}
          />
          <button
            style={ButtonStyle.Secondary}
            label="Refresh"
            emoji={{ name: "🔄" }}
            actionSetId={statusAction.id}
          />
        </action-row>
      </container>
    </message>
  )
}
