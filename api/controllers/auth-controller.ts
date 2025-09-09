import type { Request, Response, NextFunction } from "express"
import { AuthService } from "../services/auth-service"
import type { ApiResponse } from "../common/types"
import { HTTP_STATUS, SUCCESS_MESSAGES } from "../common/constants"
import { createSuccessResponse } from "../lib/response-utils"

export class AuthController {
  private authService: AuthService

  constructor() {
    this.authService = new AuthService()
  }

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = req.body
      const user = await this.authService.register(email, password, name)

      const response: ApiResponse = createSuccessResponse(user, SUCCESS_MESSAGES.CREATED)

      res.status(HTTP_STATUS.CREATED).json(response)
    } catch (error) {
      next(error)
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body
      const result = await this.authService.login(email, password)

      const response: ApiResponse = createSuccessResponse(result, "Login successful")

      res.status(HTTP_STATUS.OK).json(response)
    } catch (error) {
      next(error)
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.user
      await this.authService.logout(userId)

      const response: ApiResponse = createSuccessResponse(null, "Logout successful")

      res.status(HTTP_STATUS.OK).json(response)
    } catch (error) {
      next(error)
    }
  }
}
