import type { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { AppError } from "./exceptions"
import { createErrorResponse } from "../lib/response-utils"
import { HTTP_STATUS, ERROR_MESSAGES } from "../common/constants"
import { logger } from "../lib/logger"

export function errorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  logger.error("Error occurred:", error)

  // Handle custom application errors
  if (error instanceof AppError) {
    const response = createErrorResponse(error.message, error.message)
    return res.status(error.statusCode).json(response)
  }

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    const validationErrors = error.errors.map((err) => ({
      field: err.path.join("."),
      message: err.message,
    }))

    const response = createErrorResponse(ERROR_MESSAGES.VALIDATION_ERROR, "Validation failed")
    response.data = validationErrors

    return res.status(HTTP_STATUS.BAD_REQUEST).json(response)
  }

  // Handle unknown errors
  const response = createErrorResponse(ERROR_MESSAGES.INTERNAL_ERROR, "Something went wrong")

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(response)
}
