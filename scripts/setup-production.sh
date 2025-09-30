#!/bin/bash

# Production Setup Script

echo "🔧 Setting up Labfry for Production..."

# Create production environment files
echo "📝 Creating production environment files..."

# Frontend environment
cat > .env.production << EOF
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
NEXT_PUBLIC_SOCKET_URL=https://your-backend-url.railway.app
EOF

# Backend environment template
cat > .env.production.example << EOF
# Server Configuration
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.vercel.app

# Database (MongoDB Atlas recommended for production)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/labfry?retryWrites=true&w=majority

# JWT Configuration (Generate secure secrets)
JWT_SECRET=your-super-secure-jwt-secret-here
JWT_EXPIRES_IN=7d
COOKIE_SECRET=your-super-secure-cookie-secret-here

# Email Configuration (Gmail/SendGrid/etc.)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM="Labfry <noreply@labfry.com>"
EOF

echo "✅ Production setup completed!"
echo ""
echo "📋 Next Steps:"
echo "1. Update .env.production with your actual URLs"
echo "2. Set up MongoDB Atlas database"
echo "3. Configure email service (Gmail App Password, SendGrid, etc.)"
echo "4. Run deployment scripts:"
echo "   - ./scripts/deploy-backend.sh"
echo "   - ./scripts/deploy-frontend.sh"
echo ""
echo "🔗 Useful Links:"
echo "   - MongoDB Atlas: https://cloud.mongodb.com"
echo "   - Railway: https://railway.app"
echo "   - Vercel: https://vercel.com"
echo "   - Gmail App Passwords: https://support.google.com/accounts/answer/185833"
