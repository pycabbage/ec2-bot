import {
  EC2Client,
  DescribeInstancesCommand /*, StartInstancesCommand*/,
} from "@aws-sdk/client-ec2"
import { env } from "cloudflare:workers"

const client = new EC2Client({
  region: "ap-northeast-1",
  credentials: {
    accessKeyId: env.AWS_ACCESS_KEY_ID,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
  },
})

export async function getInstanceStatus(instanceId: string) {
  const describeCmd = new DescribeInstancesCommand({
    InstanceIds: [instanceId],
  })
  const { Reservations: describeRes } = await client.send(describeCmd)
  const instance = describeRes?.[0]?.Instances?.[0]
  if (!instance?.State?.Name) {
    throw new Error("Instance not found")
  }
  return {
    name: instance?.Tags?.find((tag) => tag.Key === "Name")?.Value,
    state: instance.State.Name,
  }
}

export async function startInstanceStatus(instanceId: string) {
  // const startCmd = new StartInstancesCommand({
  //   InstanceIds: [instanceId],
  // })
  // const startRes = await client.send(startCmd)
  // const instance = startRes.StartingInstances?.[0]
  // if (!instance?.CurrentState?.Name || !instance?.PreviousState?.Name || !instance?.InstanceId) {
  //   throw new Error("Failed to retrieve instance state")
  // }
  // return {
  //   instanceId: instance.InstanceId,
  //   currentState: instance.CurrentState.Name,
  //   previousState: instance.PreviousState.Name,
  // }

  // temporary returns placeholder
  return {
    instanceId,
    currentState: "pending",
    previousState: "stopped",
  }
}
