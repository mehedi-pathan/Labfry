require('dotenv').config();
const { emailService } = require('./src/services/emailService');

async function testEmail() {
  try {
    await emailService.sendVerificationEmail(
      "test@example.com",
      "123456",
      "Test User"
    )
    console.log("✅ Test email sent successfully")
  } catch (error) {
    console.error("❌ Test email failed:", error)
  }
  process.exit(0)
}

testEmail()

// To run this test file, use the command: ts-node testEmail.ts
// Ensure you have ts-node installed and your environment variables set up correctly.

// Note: This file is for testing email functionality only and is not part of the main application.
import mongoose from "mongoose"

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/labfry")
  .then(() => {
    console.log("Connected to MongoDB for email testing")
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err)
  })