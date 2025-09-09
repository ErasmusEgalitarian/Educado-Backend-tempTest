import { BaseError } from "./base-error"

export class ValidationError extends BaseError {
  readonly code = "VALIDATION_ERROR"
  readonly statusCode = 400

  constructor(message: string, context?: Record<string, any>) {
    super(message, context)
  }
}
