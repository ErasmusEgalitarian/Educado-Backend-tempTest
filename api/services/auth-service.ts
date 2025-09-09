import { firebaseAuth } from "../../infra/firebase/auth"
import { UserService } from "./user-service"
import { ConflictError, UnauthorizedError } from "../middleware/exceptions"
import type { User } from "../models/user-model"

export class AuthService {
  private userService: UserService

  constructor() {
    this.userService = new UserService()
  }

  async register(email: string, password: string, name: string): Promise<User> {
    try {
      // Create user in Firebase Auth
      const userRecord = await firebaseAuth.createUser({
        email,
        password,
        displayName: name,
      })

      // Create user in Firestore
      const user = await this.userService.createUser({
        email,
        name,
        firebaseUid: userRecord.uid,
      })

      return user
    } catch (error: any) {
      if (error.code === "auth/email-already-exists") {
        throw new ConflictError("User with this email already exists")
      }
      throw error
    }
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      // In a real implementation, you would verify credentials
      // For now, we'll assume Firebase handles this on the client side
      const user = await this.userService.getUserByEmail(email)

      if (!user) {
        throw new UnauthorizedError("Invalid credentials")
      }

      // Generate custom token (in practice, client would get ID token from Firebase)
      const token = await firebaseAuth.createCustomToken(user.id)

      return { user, token }
    } catch (error) {
      throw new UnauthorizedError("Invalid credentials")
    }
  }

  async logout(userId: string): Promise<void> {
    // Revoke refresh tokens
    await firebaseAuth.revokeRefreshTokens(userId)
  }
}
