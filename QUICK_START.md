# 🚀 Nomad Weekends - Quick Start Guide

## ⚡ 60-Second Demo Setup

### Prerequisites
- ✅ Java 17+ installed
- ✅ Node.js 18+ installed
- ✅ PostgreSQL running (localhost:5432)

### Step 1: Database Setup (10 seconds)
```bash
createdb nomad_db
```
Or in psql:
```sql
CREATE DATABASE nomad_db;
```

### Step 2: Start Backend (20 seconds)
```bash
cd backend
mvnw spring-boot:run     # Windows
./mvnw spring-boot:run   # Mac/Linux
```
**Wait for**: "Started NomadApplication" message  
**✨ Auto-seeded**: 10 weekend plans created automatically!

### Step 3: Start Frontend (20 seconds)
```bash
cd frontend
npm install              # First time only
npm run dev
```

### Step 4: Open Browser (10 seconds)
**Open**: http://localhost:3000

---

## 🎯 Hackathon Demo Flow

### 1. **Landing Page** (/)
- Shows AI-powered weekend plans
- Featured destinations with availability
- Click "Browse Weekend Plans"

### 2. **Weekend Plans List** (/weekend-plans)
- 10 pre-seeded plans across India
- AI match scores (visible after login)
- Click any card for details

### 3. **Plan Details** (/weekend-plans/1)
- Day-by-day AI-generated itinerary
- Group members display
- Join/Leave functionality
- Real-time participant counter

### 4. **Sign Up & Get AI Scores** (/auth)
**Test Admin Account**:
```
Email: admin@nomad.com
Password: admin123
```

After login:
- See personalized AI match scores (0-100%)
- Plans ranked by your interests

### 5. **Admin Panel** (/admin/weekend-plans)
Login as admin:
- Create new weekend plans
- Seed more demo data (instant!)
- Reset demo database

---

## 🎨 Key Features to Showcase

### ✨ AI-Powered Matching
- Scores plans 0-100% for each user
- Considers interests, location, group size, price
- Real-time personalized recommendations

### 👥 Social Group Travel
- Join plans with 4-8 like-minded travelers
- See who else is joining
- One-click join/leave

### 📅 Complete Itineraries
- AI-generated day-by-day schedules
- Themed activities
- All planning included

---

## 🎥 2-Minute Demo Script

**Opening (15s)**
> "Nomad Weekends connects solo travelers for AI-matched weekend getaways. No more traveling alone or endless planning."

**Demo Flow (60s)**
1. Show homepage → Click browse (10s)
2. Show weekend plans grid → Click one (15s)
3. Show itinerary + Join button (15s)
4. Login → Show AI scores (15s)
5. Go to admin → Seed data button (5s)

**Closing (15s)**
> "Join a trip in 60 seconds, make friends, explore India. That's Nomad Weekends."

---

## 🐛 Quick Troubleshooting

### Backend won't start?
```bash
# Check PostgreSQL running
psql -U postgres -c "SELECT version();"

# Verify database exists
psql -U postgres -l | grep nomad_db
```

### Frontend errors?
```bash
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

### Can't connect to backend?
Check `frontend/.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

---

## 🌐 Key API Endpoints

### Public
- `GET /api/weekend-plans` - All plans
- `POST /api/auth/register` - Sign up
- `POST /api/auth/login` - Login

### Authenticated
- `GET /api/weekend-plans/recommended` - AI-ranked
- `POST /api/weekend-plans/{id}/join` - Join plan
- `GET /api/weekend-plans/my-plans` - Your plans

### Admin
- `POST /api/admin/seed-weekend-plans` - Seed demo
- `POST /api/admin/reset-demo-data` - Reset DB

---

## 📊 Test Credentials

```
Admin:
Email: admin@nomad.com
Password: admin123

User:
Email: test@example.com  
Password: password123
```

Or create new at: /auth

---

## 💡 Demo Tips

1. Start logged out → browse → login → show AI scores
2. Use detail page for "wow" factor
3. Demo admin seeding for scalability
4. Show mobile responsive if possible
5. Join a plan, refresh - count updates!

---

## 📈 Project Highlights

- **15+ Entities**: WeekendPlan, User, Booking, Review...
- **8 Controllers**: Full REST API
- **AI Service**: 5-factor matching algorithm
- **17 Pages**: Complete user journey
- **Security**: JWT + Spring Security + RBAC
- **Database**: PostgreSQL + Hibernate

---

## 🎉 You're Ready!

**Open**: http://localhost:3000

Both servers running:
- Backend: http://localhost:8080
- Frontend: http://localhost:3000

---

## Access

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Health Check**: http://localhost:8081/actuator/health

## Production Build

**Backend:**
```bash
cd backend
./mvnw clean package -DskipTests
java -jar target/nomad-0.0.1-SNAPSHOT.jar
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## Common Issues

**Port 8080 already in use:**
```bash
./mvnw spring-boot:run -Dserver.port=8082
```

**Database connection failed:**
- Check PostgreSQL is running
- Verify credentials in application.properties
- Ensure database 'nomad_db' exists

**Frontend can't connect to backend:**
- Check NEXT_PUBLIC_API_BASE_URL in frontend/.env.local
- Verify backend is running on port 8080

## Next Steps

- See [README.md](README.md) for detailed documentation
- Check [ENDPOINTS.md](ENDPOINTS.md) for API reference

---

**Need help?** Check terminal logs or restart servers.
