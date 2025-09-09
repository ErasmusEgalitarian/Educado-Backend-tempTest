import { BaseError } from "./base-error"

export class NotFoundError extends BaseError {
  readonly code = "NOT_FOUND"
  readonly statusCode = 404

  constructor(resource: string, identifier?: string) {
    const message = identifier ? `${resource} with identifier '${identifier}' not found` : `${resource} not found`
    super(message, { resource, identifier })
  }
}
