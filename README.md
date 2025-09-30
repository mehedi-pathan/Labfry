# Labfry - Full Stack Authentication App

A complete full-stack authentication application with real-time presence management, built with Next.js, Express.js, MongoDB, and Socket.IO.

## 🚀 Features

### Frontend (Next.js + TypeScript + Tailwind)
- **Modern UI**: Clean, responsive design matching Figma specifications
- **Authentication Pages**: Login, Register, Email Verification, Password Reset
- **Role-Based Access**: Customer/Service Provider/Admin roles with different UI
- **Real-time Presence**: Online/offline status with Socket.IO integration
- **State Management**: Redux Toolkit for authentication and presence state
- **Toast Notifications**: User feedback for all actions
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Backend (Express.js + TypeScript + MongoDB)
- **JWT Authentication**: Secure token-based auth with HTTP-only cookies
- **Email Verification**: 6-digit code verification with Nodemailer
- **Password Reset**: Secure token-based password reset flow
- **Real-time Communication**: Socket.IO for presence management
- **Role-Based Access Control**: Admin, Customer, Service Provider roles
- **Email Templates**: Professional HTML email templates
- **Security**: Helmet, CORS, rate limiting, bcrypt password hashing

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit
- **Real-time**: Socket.IO Client
- **UI Components**: Radix UI + Custom Components
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **Email**: Nodemailer
- **Real-time**: Socket.IO
- **Security**: Helmet, CORS, Express Rate Limit

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- MongoDB database
- SMTP email service (Gmail, SendGrid, etc.)

### Frontend Setup

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Variables**:
   Create a `.env.local` file:
   \`\`\`env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
   \`\`\`

3. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

### Backend Setup

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Variables**:
   Create a `.env` file:
   \`\`\`env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   
   # Database
   MONGODB_URI=mongodb://localhost:27017/labfry
   
   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   COOKIE_SECRET=your-cookie-secret-here
   
   # Email Configuration (Gmail example)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_FROM="Labfry <noreply@labfry.com>"
   \`\`\`

3. **Seed the database**:
   \`\`\`bash
   npm run seed
   \`\`\`

4. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

## 🔐 Test Accounts

After running the seed script, you can use these test accounts:

| Role | Email | Password | Status |
|------|-------|----------|---------|
| Admin | admin@labfry.com | admin123 | Verified |
| Customer | john@example.com | password123 | Verified |
| Service Provider | jane@example.com | password123 | Verified |
| Customer | mike@example.com | password123 | Online |
| Service Provider | sarah@example.com | password123 | Online |

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Backend (Railway/Render/Vercel)

#### Railway:
\`\`\`bash
railway login
railway new
railway add
railway deploy
\`\`\`

#### Render:
1. Connect GitHub repository
2. Set environment variables
3. Deploy as Web Service

#### Vercel (Serverless):
\`\`\`bash
vercel --prod
\`\`\`

## 📁 Project Structure

### Frontend
\`\`\`
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard
│   └── profile/           # User profile
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── dashboard/        # Dashboard components
│   └── profile/          # Profile components
├── lib/                  # Utilities and configuration
│   ├── features/         # Redux slices
│   └── socket-context.tsx # Socket.IO context
└── public/               # Static assets
\`\`\`

### Backend
\`\`\`
├── src/
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── sockets/         # Socket.IO handlers
│   ├── utils/           # Utility functions
│   └── scripts/         # Database scripts
└── dist/                # Compiled JavaScript
\`\`\`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/resend-verification` - Resend verification code
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh JWT token

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)

### Presence
- `POST /api/presence/toggle` - Toggle online status
- `GET /api/presence/online` - Get online users

## 🔌 Socket.IO Events

### Client → Server
- `join` - Join user to their room
- `toggle_presence` - Toggle online/offline status
- `send_message` - Send private message
- `disconnect` - Handle disconnection

### Server → Client
- `presence_update` - User presence changed
- `user_joined` - User came online
- `user_left` - User went offline
- `private_message` - Receive private message
- `online_users` - List of online users

## 🎨 Design System

### Colors
- **Primary**: Red (#dc2626) - Labfry brand color
- **Background**: White/Gray variants
- **Text**: Dark gray (#374151)
- **Success**: Green (#22c55e)
- **Error**: Red (#ef4444)

### Typography
- **Headings**: Inter font, various weights
- **Body**: Inter font, regular weight
- **Code**: Mono font for technical content

## 🔒 Security Features

- **JWT Authentication** with HTTP-only cookies
- **Password Hashing** with bcrypt
- **Rate Limiting** on API endpoints
- **CORS Protection** with specific origins
- **Helmet** for security headers
- **Input Validation** with express-validator
- **Email Verification** required for login
- **Secure Password Reset** with time-limited tokens

## 📧 Email Templates

Professional HTML email templates for:
- **Email Verification** - 6-digit code with branding
- **Welcome Email** - Account creation confirmation
- **Password Reset** - Secure reset link
- **Password Changed** - Security notification

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@labfry.com or create an issue on GitHub.

---

**Built with ❤️ by the Labfry Team**
