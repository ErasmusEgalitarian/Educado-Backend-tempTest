import { firestore } from "../../infra/firebase/firestore"
import { logger } from "../lib/logger"

async function seedDatabase() {
  try {
    logger.info("Starting database seeding...")

    // Create sample users
    const usersCollection = firestore.collection("users")

    const sampleUsers = [
      {
        id: "user1",
        email: "john@example.com",
        name: "John Doe",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "user2",
        email: "jane@example.com",
        name: "Jane Smith",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    for (const user of sampleUsers) {
      await usersCollection.doc(user.id).set(user)
      logger.info(`Created user: ${user.email}`)
    }

    logger.info("Database seeding completed successfully")
  } catch (error) {
    logger.error("Database seeding failed:", error)
    process.exit(1)
  }
}

seedDatabase()
