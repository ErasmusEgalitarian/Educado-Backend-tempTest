import { Router } from "express"
import { AuthController } from "../controllers/auth-controller"
import { validateRequest } from "../middleware/validate-request"
import { userRegistrationSchema, userLoginSchema } from "../lib/validation"
import { authenticateToken } from "../middleware/auth-middleware"

const router = Router()
const authController = new AuthController()

router.post("/register", validateRequest(userRegistrationSchema), authController.register.bind(authController))

router.post("/login", validateRequest(userLoginSchema), authController.login.bind(authController))

router.post("/logout", authenticateToken, authController.logout.bind(authController))

export { router as authRoutes }
