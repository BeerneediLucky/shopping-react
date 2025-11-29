# AI Agent Instructions for Video Library Project

## Project Architecture

This is a React-based video library application with the following key architectural components:

### Frontend Structure
- **React + Vite**: Modern React application using Vite for build tooling
- **TypeScript** and **JavaScript**: Mixed usage across components
- **State Management**: Redux Toolkit with video slice for managing video states
- **Routing**: React Router v7 for navigation
- **Authentication**: Cookie-based auth for both users and admins

### Backend Structure
- **Express.js API** (port 5050): Handles all data operations
- **MongoDB**: Primary database (connects to mongodb://127.0.0.1:27017/video-project)
- **JSON Server** (port 4400): Used for development data

## Key Components and Data Flow

### Authentication Flow
- Login routes: `/user-login`, `/admin-login`
- Auth state managed via `react-cookie`
- Protected routes in user/admin dashboards
- Example: `src/components/user-login.tsx` demonstrates auth pattern

### Data Contracts
Located in `src/contracts/`:
```typescript
interface VideoContract {
    video_id: number;
    title: string;
    description: string;
    comments: string;
    views: number;
    likes: number;
    url: string;
    category_id: number;
}
```

### State Management
- Redux store configuration in `src/store/store.tsx`
- Video slice (`src/slicers/video-slicer.tsx`) manages video state

## Development Workflow

### Setup Commands
```bash
npm install        # Install dependencies
npm run dev       # Start Vite dev server
npm run api       # Start JSON server for development
npm run build     # Build for production
```

### API Services
1. Main API (Express): `node server/api.cjs`
2. Development API: `npm run api` (uses db.json)

### Key Development Patterns

1. Component Structure:
   - Shared components in `src/components/`
   - Route-based code splitting
   - Consistent use of TypeScript interfaces

2. State Management:
   - Use Redux for shared state
   - Local state with useState for component-specific data
   - Example: Video state in dashboard components

3. API Integration:
   - Axios for HTTP requests
   - Centralized API endpoints
   - Example pattern from user-login:
   ```typescript
   axios.get(`http://127.0.0.1:5050/get-users`)
   ```

4. Form Handling:
   - Formik for form management
   - Consistent validation patterns
   - Example in `src/components/add-video.tsx`

## Common Operations

### Adding New Videos
1. Use `VideoContract` interface
2. Implement form using Formik
3. POST to `/add-video` endpoint
4. Update Redux store using `addToSaveList`

### User Authentication
1. Check cookie presence for protected routes
2. Implement login/logout using `useCookies`
3. Redirect unauthorized access to login

### Error Handling
- Route to error components (e.g., `user-login-error.tsx`)
- API error responses with appropriate UI feedback
- Form validation with Formik

## Project Conventions

### File Organization
- Component files follow feature-based organization
- Shared interfaces in `contracts` directory
- Redux logic in `store` and `slicers` directories

### Naming Conventions
- PascalCase for component files and names
- kebab-case for file names
- camelCase for variables and functions