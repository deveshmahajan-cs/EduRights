# Deployment Guide - EduRights

## Production Build & Deployment

### Backend Deployment (e.g. Render, Railway, DigitalOcean, Heroku)
1. Set Environment Variables:
   - `PORT=5000`
   - `MONGO_URI=<Production MongoDB Atlas connection string>`
   - `JWT_SECRET=<High-entropy production secret key>`
   - `NODE_ENV=production`
2. Start Command:
   ```bash
   node server.js
   ```

### Frontend Deployment (e.g. Vercel, Netlify, Cloudflare Pages)
1. Set Build Command:
   ```bash
   npm run build
   ```
2. Set Output Directory:
   ```bash
   dist
   ```
3. Set Environment Variable:
   - `VITE_API_URL=https://your-api-domain.com/api`
