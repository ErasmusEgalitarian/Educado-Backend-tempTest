import { firestore } from "../../infra/firebase/firestore"
import type { User, CreateUserData, UpdateUserData } from "../models/user-model"
import { NotFoundError } from "../middleware/exceptions"

export class UserService {
  private usersCollection = firestore.collection("users")

  async createUser(userData: CreateUserData): Promise<User> {
    const user: User = {
      id: userData.firebaseUid,
      email: userData.email,
      name: userData.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    await this.usersCollection.doc(user.id).set(user)
    return user
  }

  async getUserById(userId: string): Promise<User> {
    const doc = await this.usersCollection.doc(userId).get()

    if (!doc.exists) {
      throw new NotFoundError("User not found")
    }

    return doc.data() as User
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const snapshot = await this.usersCollection.where("email", "==", email).limit(1).get()

    if (snapshot.empty) {
      return null
    }

    return snapshot.docs[0].data() as User
  }

  async updateUser(userId: string, updateData: UpdateUserData): Promise<User> {
    const userRef = this.usersCollection.doc(userId)
    const doc = await userRef.get()

    if (!doc.exists) {
      throw new NotFoundError("User not found")
    }

    const updatedData = {
      ...updateData,
      updatedAt: new Date(),
    }

    await userRef.update(updatedData)

    const updatedDoc = await userRef.get()
    return updatedDoc.data() as User
  }

  async deleteUser(userId: string): Promise<void> {
    const userRef = this.usersCollection.doc(userId)
    const doc = await userRef.get()

    if (!doc.exists) {
      throw new NotFoundError("User not found")
    }

    await userRef.delete()
  }
}
