import { BaseError } from "./base-error"

export class UnauthorizedError extends BaseError {
  readonly code = "UNAUTHORIZED"
  readonly statusCode = 401

  constructor(message = "Unauthorized access") {
    super(message)
  }
}
