import { Router } from "express"
import { UserController } from "../controllers/user-controller"
import { authenticateToken } from "../middleware/auth-middleware"
import { validateRequest } from "../middleware/validate-request"
import { userUpdateSchema } from "../lib/validation"

const router = Router()
const userController = new UserController()

router.get("/profile", authenticateToken, userController.getProfile.bind(userController))

router.put(
  "/profile",
  authenticateToken,
  validateRequest(userUpdateSchema),
  userController.updateProfile.bind(userController),
)

export { router as userRoutes }
