import { HTTPException } from "hono/http-exception"
import type { ContentfulStatusCode } from "hono/utils/http-status"

export function abort(message?: string, statusCode: ContentfulStatusCode = 400): never {
  throw new HTTPException(statusCode, { message })
}

export function assert(
  condition: unknown,
  message = "Assertion failed",
  statusCode: ContentfulStatusCode = 400
): asserts condition {
  if (!condition) {
    abort(message, statusCode)
  }
}
