import type { Route } from "./+types/home"
import { cloudflareContext } from "~/context"
import { Welcome } from "../welcome/welcome"

// oxlint-disable-next-line eslint/no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ]
}

export function loader({ context }: Route.LoaderArgs) {
  const { env, ctx } = context.get(cloudflareContext)
  return { hasCloudflareContext: Boolean(env && ctx) }
}

export default function Home() {
  return <Welcome />
}
