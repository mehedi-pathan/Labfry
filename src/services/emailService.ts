import dotenv from "dotenv"
dotenv.config()

import nodemailer from "nodemailer"
import { emailTemplates } from "./emailTemplates"

// Add debug logging
console.log("Email Config:", {
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  user: process.env.EMAIL_USER?.substring(0, 5) + "...",
  from: process.env.EMAIL_FROM
});

interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    console.log("Initializing email service with:", {
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      user: process.env.EMAIL_USER?.substring(0, 5) + "..."
    });

    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      debug: true // Enable debug logging
    });

    // Verify connection on startup
    this.verifyConnection();
  }

  private async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log("✅ Email service connected successfully");
    } catch (error) {
      console.error("❌ Email service connection failed:", error);
      throw error;
    }
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL_FROM || `"Labfry" <no-reply@labfry.com>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      })
      console.log(`✅ Email sent successfully to ${options.to}`)
    } catch (error) {
      console.error("❌ Email sending failed:", error)
      throw new Error("Failed to send email")
    }
  }

  async sendVerificationEmail(email: string, code: string, name: string): Promise<void> {
    const html = emailTemplates.verification(name, code)
    await this.sendEmail({
      to: email,
      subject: "Verify Your Labfry Account",
      html,
      text: `Hi ${name}, Your verification code is: ${code}`,
    })
  }

  async sendPasswordResetEmail(email: string, resetToken: string, name: string): Promise<void> {
    const resetUrl = `${process.env.FRONTEND_URL}/auth/reset-password?token=${resetToken}`
    const html = emailTemplates.passwordReset(name, resetUrl)
    await this.sendEmail({
      to: email,
      subject: "Reset Your Labfry Password",
      html,
      text: `Hi ${name}, Click this link to reset your password: ${resetUrl}`,
    })
  }

  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    const html = emailTemplates.welcome(name)
    await this.sendEmail({
      to: email,
      subject: "Welcome to Labfry!",
      html,
      text: `Welcome to Labfry, ${name}! Your account has been successfully created.`,
    })
  }

  async sendPasswordChangeNotification(email: string, name: string): Promise<void> {
    const html = emailTemplates.passwordChanged(name)
    await this.sendEmail({
      to: email,
      subject: "Password Changed Successfully",
      html,
      text: `Hi ${name}, Your password has been changed successfully.`,
    })
  }
}

export const emailService = new EmailService()
