import type { Request, Response, NextFunction } from "express"
import { UserService } from "../services/user-service"
import type { ApiResponse } from "../common/types"
import { HTTP_STATUS, SUCCESS_MESSAGES } from "../common/constants"
import { createSuccessResponse } from "../lib/response-utils"

export class UserController {
  private userService: UserService

  constructor() {
    this.userService = new UserService()
  }

  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.user
      const user = await this.userService.getUserById(userId)

      const response: ApiResponse = createSuccessResponse(user, SUCCESS_MESSAGES.RETRIEVED)

      res.status(HTTP_STATUS.OK).json(response)
    } catch (error) {
      next(error)
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.user
      const updateData = req.body
      const user = await this.userService.updateUser(userId, updateData)

      const response: ApiResponse = createSuccessResponse(user, SUCCESS_MESSAGES.UPDATED)

      res.status(HTTP_STATUS.OK).json(response)
    } catch (error) {
      next(error)
    }
  }
}
