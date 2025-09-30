export const emailTemplates = {
  verification: (name: string, code: string) => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify Your Account</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { color: #dc2626; font-size: 24px; font-weight: bold; }
        .code-box { background: #f8f9fa; border: 2px solid #dc2626; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
        .code { font-size: 32px; font-weight: bold; color: #dc2626; letter-spacing: 4px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">labfry</div>
          <p style="color: #666; margin: 5px 0;">لابفري</p>
        </div>
        
        <h2>Verify Your Email Address</h2>
        <p>Hi ${name},</p>
        <p>Thank you for signing up for Labfry! To complete your registration, please verify your email address by entering the code below:</p>
        
        <div class="code-box">
          <div class="code">${code}</div>
        </div>
        
        <p>This code will expire in 10 minutes for security reasons.</p>
        <p>If you didn't create an account with Labfry, please ignore this email.</p>
        
        <div class="footer">
          <p>© 2025 Labfry. All rights reserved.</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `,

  passwordReset: (name: string, resetUrl: string) => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your Password</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { color: #dc2626; font-size: 24px; font-weight: bold; }
        .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">labfry</div>
          <p style="color: #666; margin: 5px 0;">لابفري</p>
        </div>
        
        <h2>Reset Your Password</h2>
        <p>Hi ${name},</p>
        <p>We received a request to reset your password for your Labfry account. Click the button below to create a new password:</p>
        
        <div style="text-align: center;">
          <a href="${resetUrl}" class="button">Reset Password</a>
        </div>
        
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #666;">${resetUrl}</p>
        
        <p>This link will expire in 1 hour for security reasons.</p>
        <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
        
        <div class="footer">
          <p>© 2025 Labfry. All rights reserved.</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `,

  welcome: (name: string) => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Labfry</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { color: #dc2626; font-size: 24px; font-weight: bold; }
        .welcome-box { background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 30px; border-radius: 12px; text-align: center; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">labfry</div>
          <p style="color: #666; margin: 5px 0;">لابفري</p>
        </div>
        
        <div class="welcome-box">
          <h2 style="margin: 0 0 10px 0;">Welcome to Labfry!</h2>
          <p style="margin: 0; opacity: 0.9;">Your account has been successfully created</p>
        </div>
        
        <p>Hi ${name},</p>
        <p>Congratulations! Your Labfry account is now active and ready to use. You can now:</p>
        
        <ul>
          <li>Access your personalized dashboard</li>
          <li>Manage your profile and preferences</li>
          <li>Connect with other users in real-time</li>
          <li>Enjoy all the features Labfry has to offer</li>
        </ul>
        
        <p>If you have any questions or need assistance, our support team is here to help.</p>
        <p>Thank you for choosing Labfry!</p>
        
        <div class="footer">
          <p>© 2025 Labfry. All rights reserved.</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `,

  passwordChanged: (name: string) => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Changed</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { color: #dc2626; font-size: 24px; font-weight: bold; }
        .success-box { background: #f0fdf4; border: 2px solid #22c55e; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">labfry</div>
          <p style="color: #666; margin: 5px 0;">لابفري</p>
        </div>
        
        <div class="success-box">
          <h2 style="color: #22c55e; margin: 0 0 10px 0;">Password Changed Successfully!</h2>
          <p style="margin: 0; color: #16a34a;">Your account is secure</p>
        </div>
        
        <p>Hi ${name},</p>
        <p>This email confirms that your password has been successfully changed for your Labfry account.</p>
        
        <p><strong>When:</strong> ${new Date().toLocaleString()}</p>
        
        <p>If you made this change, no further action is required. Your account remains secure.</p>
        <p>If you did not make this change, please contact our support team immediately.</p>
        
        <div class="footer">
          <p>© 2025 Labfry. All rights reserved.</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `,
}
