# Authentication System - User Guide

## Overview
Farmmy uses a simplified 2-role authentication system for the MVP phase:
- **ADMIN**: Full system access (farm owners)
- **USER**: Standard access (farm managers/workers)

## API Endpoints

### 1. Register New User
**POST** `/api/auth/register`

```json
{
  "email": "farmer@example.com",
  "password": "securePassword123",
  "name": "John Farmer",
  "role": "USER"  // Optional, defaults to "USER"
}
```

**Response:**
```json
{
  "user": {
    "id": "clx...",
    "email": "farmer@example.com",
    "name": "John Farmer",
    "role": "USER",
    "createdAt": "2026-02-12T..."
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login
**POST** `/api/auth/login`

```json
{
  "email": "farmer@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "user": {
    "id": "clx...",
    "email": "farmer@example.com",
    "name": "John Farmer",
    "role": "USER"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Get Current User
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "id": "clx...",
  "email": "farmer@example.com",
  "name": "John Farmer",
  "role": "USER",
  "createdAt": "2026-02-12T..."
}
```

## Middleware Usage

### Protect Routes (Require Authentication)
```typescript
import { authenticateToken } from '../middleware/auth.js';

router.get('/protected', authenticateToken, (req, res) => {
  // req.user contains: { userId, email, role }
  res.json({ message: 'You are authenticated!', user: req.user });
});
```

### Require Admin Access
```typescript
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

router.delete('/users/:id', authenticateToken, requireAdmin, (req, res) => {
  // Only ADMIN role can access this
  res.json({ message: 'User deleted' });
});
```

## Security Features
- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ JWT tokens with 7-day expiration
- ✅ Input validation with Zod
- ✅ Role-based access control (RBAC)
- ✅ Type-safe Prisma schema with UserRole enum

## Example: Creating First Admin User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@farmmy.com",
    "password": "Admin123!",
    "name": "Farm Owner",
    "role": "ADMIN"
  }'
```

## Token Storage (Frontend)
Store the JWT token in localStorage or sessionStorage:

```javascript
// After login
const { token, user } = await loginAPI(email, password);
localStorage.setItem('authToken', token);
localStorage.setItem('user', JSON.stringify(user));

// For authenticated requests
const token = localStorage.getItem('authToken');
fetch('/api/flocks', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Next Steps
- [ ] Add password reset functionality
- [ ] Implement refresh tokens
- [ ] Add email verification
- [ ] Expand to 6-role system (Owner, Manager, Worker, Vet, Accountant, Viewer)
