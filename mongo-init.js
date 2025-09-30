// MongoDB initialization script
// This file runs in MongoDB shell context where 'db' and 'print' are global variables

// eslint-disable-next-line no-undef
const labfryDb = db.getSiblingDB("labfry")

// Create collections
labfryDb.createCollection("users")

// Create indexes for better performance
labfryDb.users.createIndex({ email: 1 }, { unique: true })
labfryDb.users.createIndex({ emailVerificationToken: 1 })
labfryDb.users.createIndex({ passwordResetToken: 1 })
labfryDb.users.createIndex({ isOnline: 1 })
labfryDb.users.createIndex({ role: 1 })
labfryDb.users.createIndex({ createdAt: 1 })

// eslint-disable-next-line no-undef
print("Database initialized successfully")
