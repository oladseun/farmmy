# 🌱 Farmmy - Smart Farm Management System

A modern, full-stack farm management application built with **100% free technologies** for MVP development.

## 🚀 Features

- 📊 **Dashboard** - Real-time farm overview with stats and activities
- 🌾 **Crop Management** - Track crop health, growth stages, and harvest schedules
- 🐄 **Livestock Tracking** - Monitor animal health and checkups
- 📦 **Inventory System** - Manage farm supplies and materials
- 🤖 **AI Assistant** - Get intelligent farming recommendations powered by Google Gemini

## 🛠️ Tech Stack (100% Free)

### Frontend
- **React 18** + **TypeScript** - Modern UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing

### Backend
- **Node.js** + **Express** - RESTful API server
- **TypeScript** - Type-safe backend code
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Relational database

### AI Integration
- **Google Gemini 1.5 Flash** - Free AI API (15 req/min, 1M tokens/day)

### Free Hosting Options
- **Frontend**: Vercel (unlimited bandwidth)
- **Backend**: Render (750 hours/month free)
- **Database**: Neon, Supabase, or Railway (free tiers)

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### 1. Clone & Install

```bash
cd farmmy

# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### 2. Set Up Environment Variables

#### Frontend (.env in `client/`)
```bash
cp .env.example .env
```
Edit `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend (.env in `server/`)
```bash
cp .env.example .env
```
Edit `server/.env`:
```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/farmmy"
GEMINI_API_KEY=your_gemini_api_key_here
JWT_SECRET=your_secret_key_here
```

### 3. Get Free API Keys

#### Google Gemini API (Free)
1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy and paste into `server/.env`

#### Free PostgreSQL Database
Choose one:

**Option A: Neon (Recommended)**
1. Visit https://neon.tech
2. Sign up (free)
3. Create new project
4. Copy connection string to `DATABASE_URL`

**Option B: Supabase**
1. Visit https://supabase.com
2. Create project
3. Get connection string from Settings → Database

**Option C: Railway**
1. Visit https://railway.app
2. Create PostgreSQL database
3. Copy connection string

### 4. Initialize Database

```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Run the Application

#### Terminal 1 - Backend
```bash
cd server
npm run dev
```
Server runs on http://localhost:5000

#### Terminal 2 - Frontend
```bash
cd client
npm run dev
```
Frontend runs on http://localhost:3000

## 🎯 Usage

1. Open http://localhost:3000 in your browser
2. Navigate through different sections:
   - **Dashboard** - View farm overview
   - **Crops** - Manage your crops
   - **Livestock** - Track animals
   - **Inventory** - Monitor supplies
   - **AI Assistant** - Ask farming questions

## 🤖 AI Features

The AI Assistant uses Google Gemini to provide:
- Crop recommendations based on soil and weather
- Pest and disease identification
- Farm management advice
- Yield predictions and analytics

## 📁 Project Structure

```
farmmy/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   └── App.tsx        # Main app component
│   └── package.json
│
├── server/                # Express backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── index.ts      # Server entry point
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   └── package.json
│
└── README.md
```

## 🚀 Deployment

### Frontend (Vercel - Free)
```bash
cd client
npm run build
# Deploy to Vercel via GitHub or CLI
```

### Backend (Render - Free)
1. Push code to GitHub
2. Connect Render to your repository
3. Add environment variables
4. Deploy!

### Database
Use Neon, Supabase, or Railway free tier (already configured)

## 💰 Cost Breakdown

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel (Frontend) | Unlimited | $0 |
| Render (Backend) | 750 hrs/month | $0 |
| Neon (Database) | 5GB storage | $0 |
| Gemini API | 1M tokens/day | $0 |
| **TOTAL** | | **$0/month** |

## 🔧 Development Commands

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend
```bash
npm run dev              # Start dev server with hot reload
npm run build            # Compile TypeScript
npm start                # Run production build
npm run prisma:studio    # Open Prisma Studio (DB GUI)
```

## 🤝 Contributing

This is an MVP project. Feel free to fork and customize for your needs!

## 📄 License

MIT License - Free to use for personal and commercial projects

## 🌟 Next Steps

- [ ] Add authentication (JWT)
- [ ] Implement real-time updates
- [ ] Add image upload for pest identification
- [ ] Create mobile app version
- [ ] Add weather API integration
- [ ] Implement notifications system

---

Built with ❤️ using 100% free technologies
