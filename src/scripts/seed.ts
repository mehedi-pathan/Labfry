import mongoose from "mongoose"
import User from "../models/User"
import dotenv from "dotenv"

dotenv.config()

const seedUsers = [
  {
    name: "Admin User",
    email: "admin@labfry.com",
    passwordHash: "admin123", // Will be hashed by pre-save middleware
    role: "admin",
    isEmailVerified: true,
    isOnline: false,
  },
  {
    name: "John Doe",
    email: "john@example.com",
    passwordHash: "password123",
    role: "customer",
    isEmailVerified: true,
    isOnline: false,
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    passwordHash: "password123",
    role: "service_provider",
    isEmailVerified: true,
    isOnline: false,
  },
  {
    name: "Mike Johnson",
    email: "mike@example.com",
    passwordHash: "password123",
    role: "customer",
    isEmailVerified: true,
    isOnline: true,
  },
  {
    name: "Sarah Wilson",
    email: "sarah@example.com",
    passwordHash: "password123",
    role: "service_provider",
    isEmailVerified: true,
    isOnline: true,
  },
]

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI!)
    console.log("Connected to MongoDB")

    // Clear existing users
    await User.deleteMany({})
    console.log("Cleared existing users")

    // Create seed users
    for (const userData of seedUsers) {
      const user = new User(userData)
      await user.save()
      console.log(`Created user: ${user.name} (${user.email})`)
    }

    console.log("Database seeded successfully!")
    console.log("\nTest Accounts:")
    console.log("Admin: admin@labfry.com / admin123")
    console.log("Customer: john@example.com / password123")
    console.log("Service Provider: jane@example.com / password123")
    console.log("Customer (Online): mike@example.com / password123")
    console.log("Service Provider (Online): sarah@example.com / password123")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await mongoose.disconnect()
    console.log("Disconnected from MongoDB")
    process.exit(0)
  }
}

seedDatabase()
