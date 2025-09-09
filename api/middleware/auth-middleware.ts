import type { Request, Response, NextFunction } from "express"
import { UnauthorizedError } from "./exceptions"
import { firebaseAuth } from "../../infra/firebase/auth"

declare global {
  namespace Express {
    interface Request {
      user: {
        userId: string
        email: string
      }
    }
  }
}

export async function authenticateToken(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(" ")[1]

    if (!token) {
      throw new UnauthorizedError("Access token required")
    }

    const decodedToken = await firebaseAuth.verifyIdToken(token)
    req.user = {
      userId: decodedToken.uid,
      email: decodedToken.email!,
    }

    next()
  } catch (error) {
    next(new UnauthorizedError("Invalid or expired token"))
  }
}
