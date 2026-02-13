# Farmmy 🌱

**Smart Farm Management Console** — AI-powered poultry & livestock management platform.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite + Tailwind CSS |
| **Backend** | Express + TypeScript |
| **Database** | PostgreSQL + Prisma ORM |
| **Auth** | JWT + bcrypt + RBAC |
| **AI** | Google Gemini API |

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database (or [Neon](https://neon.tech) for serverless)

### Setup

```bash
# Clone
git clone https://github.com/seun/farmmy.git
cd farmmy

# Server
cd server
cp .env.example .env    # Add your DATABASE_URL & JWT_SECRET
npm install
npx prisma migrate dev
npm run dev

# Client (new terminal)
cd client
cp .env.example .env    # Set VITE_API_URL
npm install
npm run dev
```

### Environment Variables

**Server** (`.env`):
```
PORT=5000
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
GEMINI_API_KEY=your-key
```

**Client** (`.env`):
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Get JWT token |
| GET | `/api/auth/me` | ✅ | Current user |
| GET | `/api/flocks` | ✅ | List flocks |
| POST | `/api/flocks` | ✅ | Create flock |
| GET | `/api/flocks/:id` | ✅ | Flock details |
| PUT | `/api/flocks/:id` | ✅ | Update flock |
| DELETE | `/api/flocks/:id` | ✅ | Delete flock |

## License

MIT
