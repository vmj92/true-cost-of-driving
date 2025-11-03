# Quick Setup Guide

## Step 1: Get OpenRouteService API Key (5 minutes)

1. Go to https://openrouteservice.org/dev/#/signup
2. Create a free account (no credit card required)
3. Go to https://openrouteservice.org/dev/#/home
4. Click "Request a Token"
5. Copy your API key

## Step 2: Backend Setup

```bash
cd backend
npm install
# Add your API key to .env file
echo "OPENROUTE_API_KEY=your_key_here" > .env
echo "PORT=3001" >> .env
echo "NODE_ENV=development" >> .env
npm start
```

You should see:
```
🚗 True Cost of Driving API
📡 Server running on http://localhost:3001
🔑 API Key configured: Yes
```

## Step 3: Frontend Setup (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜ Local: http://localhost:3000
```

## Step 4: Test the App

1. Open http://localhost:3000 in your browser
2. Click "Example" button to load a sample route
3. Click "Calculate True Cost"
4. You should see the iceberg visualization and cost breakdown!

## Troubleshooting

### "Location not found" error
- Make sure you're using Canadian addresses or cities
- Try format: "City, Province" (e.g., "Montreal, QC")

### Backend won't start
- Check if port 3001 is available: `lsof -i :3001`
- Verify your .env file has OPENROUTE_API_KEY set

### Frontend won't connect to backend
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Vite proxy is configured in vite.config.js

### API key issues
- Free tier limit: 2,000 requests/day
- Check your dashboard: https://openrouteservice.org/dev/#/home
- Generate a new key if needed

## Production Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Railway/Render)
1. Connect your Git repository
2. Set environment variable: OPENROUTE_API_KEY
3. Set start command: `cd backend && npm start`

## Next Steps

- Read the main README.md for full documentation
- Check backend/data/README_SOURCES.md for data source details
- Explore the calculation logic in backend/utils/calculations.js
- Customize the frontend components in frontend/src/components/

Enjoy exploring the true cost of driving! 🚗
