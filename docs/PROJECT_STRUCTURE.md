# Project Structure

## Overview

This document describes the production-ready structure of the Nomad travel booking platform.

## Directory Structure

```
nomad/
├── backend/                     # Backend Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/           # Java source code
│   │   │   │   └── com/tripfactory/nomad/
│   │   │   │       ├── api/
│   │   │   │       │   ├── controller/    # REST controllers
│   │   │   │       │   ├── dto/          # Data Transfer Objects
│   │   │   │       │   └── mapper/       # DTO mappers
│   │   │   │       ├── config/           # Configuration classes
│   │   │   │       ├── domain/           # Domain entities
│   │   │   │       ├── repository/       # Data access layer
│   │   │   │       ├── security/         # Security & JWT
│   │   │   │       ├── service/          # Business logic
│   │   │   │       └── util/             # Utilities
│   │   │   └── resources/
│   │   │       ├── application.properties # Configuration
│   │   │       └── static/               # Static resources
│   │   └── test/                # Unit and integration tests
│   ├── logs/                    # Application logs
│   ├── profile-photos/          # User profile photos
│   ├── pom.xml                 # Maven dependencies
│   ├── mvnw                    # Maven wrapper (Unix)
│   ├── mvnw.cmd                # Maven wrapper (Windows)
│   └── README.md               # Backend documentation
│
├── frontend/                    # Frontend Next.js application
│   ├── src/
│   │   ├── app/                # Next.js App Router
│   │   │   ├── (routes)/       # Application pages
│   │   │   ├── api/            # API routes
│   │   │   ├── layout.tsx      # Root layout
│   │   │   ├── page.tsx        # Home page
│   │   │   └── globals.css     # Global styles
│   │   ├── components/         # React components
│   │   │   ├── EnrollButton.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MapView.tsx
│   │   │   ├── PackageCard.tsx
│   │   │   └── ...
│   │   ├── context/            # React Context
│   │   │   └── TourCartContext.tsx
│   │   ├── lib/                # API clients & utilities
│   │   │   ├── api.ts
│   │   │   ├── authApi.ts
│   │   │   ├── tripApi.ts
│   │   │   └── ...
│   │   └── types/              # TypeScript types
│   ├── public/                 # Static assets
│   ├── package.json           # Node dependencies
│   ├── tsconfig.json          # TypeScript config
│   ├── tailwind.config.ts     # Tailwind CSS config
│   ├── next.config.js         # Next.js config
│   └── README.md              # Frontend documentation
│
├── docs/                       # Project documentation
│   ├── ENDPOINTS.md           # API endpoints documentation
│   ├── ENDPOINTS_CHECKS.md    # Endpoint test results
│   └── HELP.md                # General help documentation
│
├── scripts/                    # Utility scripts
│   └── ENDPOINTS_CHECKS.ps1   # Endpoint testing script
│
├── misc/                       # Miscellaneous files
│   ├── cookies.txt
│   ├── trips-backup.txt
│   ├── trips-styled.tsx
│   └── image.png
│
├── .git/                       # Git repository
├── .gitignore                 # Git ignore rules
├── .gitattributes             # Git attributes
├── .env.example               # Environment variables template
├── docker-compose.yml         # Docker Compose configuration
├── CONTRIBUTING.md            # Contribution guidelines
└── LICENSE                    # License file
```

## Key Directories

### Backend (`/backend`)

The backend is a Spring Boot application using Java 17 and Maven.

**Key Components:**
- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic
- **Repositories**: Data access using Spring Data JPA
- **DTOs**: Data transfer objects for API
- **Security**: JWT authentication and authorization
- **Config**: Application configuration classes

**Build Tool**: Maven
**Port**: 8080 (API), 8081 (Actuator)

### Frontend (`/frontend`)

The frontend is a Next.js 14 application using React 18 and TypeScript.

**Key Components:**
- **App Router**: Next.js 14 app directory structure
- **Components**: Reusable React components
- **API Clients**: Axios-based API integration
- **Context**: React Context for state management
- **Types**: TypeScript type definitions

**Build Tool**: npm
**Port**: 3000

### Documentation (`/docs`)

Contains all project documentation including:
- API endpoint specifications
- Endpoint testing results
- General help and setup guides

### Scripts (`/scripts`)

Utility scripts for development and testing:
- Endpoint smoke tests
- Database migrations (if added)
- Deployment scripts (if added)

### Miscellaneous (`/misc`)

Temporary files, backups, and reference materials that don't fit in other directories.

## Configuration Files

### Root Level

| File | Purpose |
|------|---------|
| `.gitignore` | Files to ignore in version control |
| `.env.example` | Template for environment variables |
| `docker-compose.yml` | Multi-container Docker configuration |
| `Makefile` | Development commands (Unix/Linux) |
| `setup.ps1` | Setup script (Windows) |
| `
### Backend

| File | Purpose |
|------|---------|
| `pom.xml` | Maven dependencies and build config |
| `application.properties` | Spring Boot configuration |
| `Dockerfile` | Docker image configuration |

### Frontend

| File | Purpose |
|------|---------|ts |
| `tsconfig.json` | TypeScript compiler configuration |
| `next.config.js` | Next.js framework configuration |
| `tailwind.config.ts` | Tailwind CSS configuration |
| `.env.local` | Local environment variables |
| `Dockerfile` | Docker image configuration |

## Development Workflow


1. **Setup**: `.\setup.ps1 setup` (Windows) or `make setup` (Unix)
2. **Start Backend**: `cd backend && ./mvnw spring-boot:run`
3. **Start Frontend**: `cd frontend && npm run dev`

### Docker Development
tart Backend**: `cd backend && ./mvnw spring-boot:run`
2. **Start Frontend**: `cd frontend && npm run dev& npm test`
3. **All Tests**: `make test` (Unix) or `.\setup.ps1 test` (Windows)

### Building

1. **Backend Build**: `cd backend && ./mvnw clean package`
2. **Frontend Build**: `cd frontend && npm run build`
3. **All Builds**: `make build` (Unix) or `.\setup.ps1 build` (Windows)

## Environment Variables
### Backend

Located in `backend/src/main/resources/application.properties`:
- Database configuration
- JWT secret
- API keys (Razorpay, Mapbox)

### Frontend

Located in `frontend/.env.local`:
- `NEXT_PUBLIC_API_BASE_URL` - Backend API URL

## Ports

| Service | Port | Purpose |
|---------|------|---------|
| Backend API | 8080 | REST API endpoints |
| Actuator | 8081 | Health checks & metrics |
| Frontend | 3000 | Web application |
| PostgreSQL | 5432 | Database |

## Deployment

### Production Checklist

- [ ] Update all secrets in production
- [ ] Set `NOMAD_DEV_PAYMENTS=false`
- [ ] Configure production database
- [ ] Set up SSL certificates
- [ ] Configure CORS properly
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Set up CI/CD pipeline

### Docker Deployment

```bash
# Build images
docker-compose build

# Start in production mode
docker-compose up -d

# View logs
---e PostgreSQL backup tools
- Files: `backend/profile-photos/`
- Code: Git repository

### Updates

- Backend dependencies: Update `pom.xml`, run `./mvnw clean install`
- Frontend dependencies: Update `package.json`, run `npm install`

## Security

- JWT tokens for authentication
- HTTPS in production
- Environment variables for secrets
- Input validation on all endpoints
- SQL injection prevention (JPA)
- XSS prevention (React)
- CSRF protection (Spring Security)

## Performance

- Database indexing
- Query optimization
- Caching where appropriate
- Image optimization (Next.js)
- Code splitting (Next.js)
- Lazy loading

## Monitoring

- Health endpoint: `/actuator/health`
- Metrics endpoint: `/actuator/metrics`
- Application logs
- Database monitoring
- Error tracking (add Sentry/etc)

---

For more information, see the README.md files in each directory.
