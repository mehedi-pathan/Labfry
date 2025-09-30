# Development Setup Guide

## Quick Start

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up Environment Variables**
   \`\`\`bash
   cp .env.local .env
   # Edit .env with your actual values
   \`\`\`

3. **Start MongoDB** (if using local MongoDB)
   \`\`\`bash
   mongod
   \`\`\`

4. **Run Full Stack Development**
   \`\`\`bash
   npm run dev:full
   \`\`\`
   This starts both the Next.js frontend (port 3000) and Express backend (port 5000)

## Alternative: Run Separately

**Terminal 1 - Backend Server:**
\`\`\`bash
npm run server:dev
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
npm run dev
\`\`\`

## Available Scripts

- `npm run dev` - Start Next.js frontend only
- `npm run server` - Start Express backend once
- `npm run server:dev` - Start Express backend with auto-reload
- `npm run dev:full` - Start both frontend and backend concurrently

## Troubleshooting

### "Failed to fetch" Error
1. Make sure backend server is running on port 5000
2. Check that MongoDB is running
3. Verify environment variables in `.env`
4. Check browser console for detailed error messages

### Backend Not Starting
1. Install backend dependencies: `npm install`
2. Check MongoDB connection string
3. Verify port 5000 is not in use: `lsof -i :5000`

## Test Accounts

After running the seed script, these accounts are available:
- **Admin**: admin@labfry.com / admin123
- **Customer**: john@example.com / password123
- **Service Provider**: jane@example.com / password123
