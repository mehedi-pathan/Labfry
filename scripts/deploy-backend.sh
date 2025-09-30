#!/bin/bash

# Backend Deployment Script for Railway

echo "🚀 Deploying Labfry Backend to Railway..."

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Login to Railway (if not already logged in)
echo "🔐 Checking Railway authentication..."
railway login

# Deploy to Railway
echo "🌐 Deploying to Railway..."
railway up

echo "✅ Backend deployment completed!"
echo "🔗 Check your Railway dashboard for the deployment URL"
