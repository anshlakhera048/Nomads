# Frontend - Next.js Application

This directory contains the frontend code for the Nomad travel booking platform.

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios
- Mapbox GL JS
- React Leaflet

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── (routes)/          # Page routes
│   │   ├── api/               # API routes
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   ├── context/               # React context
│   ├── lib/                   # API clients & utilities
│   └── types/                 # TypeScript types
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Running Locally

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Configuration

Create `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

### Development

```bash
# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Linting

```bash
npm run lint
```

## Features

### Pages

- `/` - Home page with featured packages
- `/auth` - Login/Register
- `/packages` - Browse travel packages
- `/trip-planner` - Custom trip planning
- `/trips` - User's bookings
- `/profile` - User profile
- `/admin` - Admin dashboard
- `/map` - Interactive map view

### Components

- **Header/Footer** - Navigation and branding
- **PackageCard** - Display travel package
- **MapView** - Interactive maps
- **ProtectedPage** - Authentication wrapper
- **TourCartButton** - Shopping cart

### API Integration

All API calls are in `src/lib/*Api.ts` files:
- `authApi.ts` - Authentication
- `tripApi.ts` - Trips/Packages
- `bookingApi.ts` - Bookings
- `paymentApi.ts` - Razorpay integration
- `placeApi.ts` - Places & POIs

## Environment Variables

### Required

- `NEXT_PUBLIC_API_BASE_URL` - Backend API URL

### Optional

- `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Razorpay public key
- `NEXT_PUBLIC_MAPBOX_TOKEN` - Mapbox access token

## Styling

- Uses Tailwind CSS for utility-first styling
- Custom theme configuration in `tailwind.config.ts`
- Global styles in `src/app/globals.css`

## Troubleshooting

### Build Cache Issues

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### API Connection Issues

- Verify `NEXT_PUBLIC_API_BASE_URL` is correct
- Check backend is running
- Check CORS configuration on backend

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

1. **Hot Reload**: Changes auto-reload in dev mode
2. **TypeScript**: Enable strict mode for better type safety
3. **API Calls**: Always handle errors and loading states
4. **Authentication**: Use ProtectedPage HOC for protected routes
5. **State Management**: Context API is used for global state

## Performance

- Images optimized with Next.js Image component
- Code splitting automatic with Next.js
- Lazy loading for maps and heavy components
- Static generation where possible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
