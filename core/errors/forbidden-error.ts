import { BaseError } from "./base-error"

export class ForbiddenError extends BaseError {
  readonly code = "FORBIDDEN"
  readonly statusCode = 403

  constructor(message = "Access forbidden") {
    super(message)
  }
}
