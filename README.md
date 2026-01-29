# Next.js Authentication Example

A complete authentication system built with Next.js 14, NextAuth v5, Prisma, SQLite, and Tailwind CSS.

## Features

- User registration with email and password
- Credential-based authentication
- Secure password hashing with bcrypt (10 salt rounds)
- Protected routes with server-side session checking
- SQLite database with Prisma ORM
- Modern, responsive UI with Tailwind CSS
- Session management with JWT
- Automatic redirection for authenticated/unauthenticated users

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: JavaScript
- **Authentication**: NextAuth.js v5 (Auth.js)
- **Database**: SQLite with Prisma ORM v5.22
- **Password Hashing**: bcryptjs
- **Styling**: Tailwind CSS v4

## Prerequisites

Node.js version 20.9.0 or higher is recommended for Next.js 16.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

The `.env` file is already created with the following variables:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
```

**Important**: Change the `NEXTAUTH_SECRET` to a secure random string in production.

### 3. Initialize Database

The database has already been initialized and migrated. If you need to reset it:

```bash
npx prisma migrate reset
npx prisma migrate dev --name init
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.js  # NextAuth API handler
│   │   └── register/route.js            # User registration endpoint
│   ├── dashboard/page.js                # Protected dashboard page
│   ├── login/page.js                    # Login page
│   ├── register/page.js                 # Registration page
│   ├── layout.js                        # Root layout with SessionProvider
│   └── page.js                          # Home page
├── components/
│   ├── Navbar.js                        # Navigation with auth state
│   ├── SessionProvider.js               # Client-side session provider
│   └── SignOutButton.js                 # Logout button component
├── lib/
│   └── auth.js                          # Auth utility functions
├── prisma/
│   ├── schema.prisma                    # Database schema
│   └── migrations/                      # Database migrations
├── auth.config.js                       # NextAuth configuration
└── auth.js                              # NextAuth handlers export
```

## Usage

### Register a New User

1. Navigate to `/register` or click "Sign up" in the navigation
2. Fill in your name (optional), email, and password (minimum 6 characters)
3. Click "Sign up"
4. You'll be redirected to the login page

### Login

1. Navigate to `/login` or click "Sign in"
2. Enter your email and password
3. Click "Sign in"
4. You'll be redirected to the dashboard

### Access Protected Routes

- The `/dashboard` route is protected and requires authentication
- Unauthenticated users are automatically redirected to `/login`
- The dashboard displays user information from the session

### Logout

- Click the "Sign out" button in the navigation or dashboard
- You'll be redirected to the login page
- Your session will be cleared

## Database Management

### View Database with Prisma Studio

```bash
npx prisma studio
```

This opens a visual database editor at [http://localhost:5555](http://localhost:5555)

### Database Schema

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String
  createdAt DateTime @default(now())
}
```

## Security Features

- Passwords are hashed using bcrypt with 10 salt rounds
- Environment variables for sensitive configuration
- NEXTAUTH_SECRET for JWT signing
- Input validation on registration (email format, password length)
- Duplicate email checking
- SQL injection protection via Prisma
- CSRF protection built into NextAuth
- Server-side session verification for protected routes

## API Endpoints

### POST /api/register

Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe" // optional
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### POST /api/auth/signin

Sign in with credentials (handled by NextAuth).

### POST /api/auth/signout

Sign out (handled by NextAuth).

## Testing the Application

1. **Registration Flow**:
   - Go to `/register`
   - Create an account with valid credentials
   - Verify redirect to login page with success message

2. **Login Flow**:
   - Go to `/login`
   - Enter your credentials
   - Verify redirect to dashboard

3. **Protected Routes**:
   - Try accessing `/dashboard` without logging in (should redirect to `/login`)
   - Login and access `/dashboard` (should display user info)

4. **Session Persistence**:
   - Login and refresh the page
   - Verify you remain logged in

5. **Logout**:
   - Click "Sign out"
   - Verify redirect to login page
   - Try accessing `/dashboard` (should redirect to `/login`)

## Troubleshooting

### Node.js Version Error

If you see "Node.js version >=20.9.0 is required", upgrade your Node.js:

```bash
# Using nvm
nvm install 20
nvm use 20

# Or download from nodejs.org
```

### Database Issues

Reset the database:

```bash
rm -rf prisma/migrations
rm prisma/dev.db
npx prisma migrate dev --name init
```

### Authentication Not Working

1. Check that `.env` file exists with `NEXTAUTH_SECRET`
2. Verify the database has been migrated
3. Clear browser cookies and try again

## Production Deployment

Before deploying to production:

1. **Change NEXTAUTH_SECRET**: Generate a secure random string:
   ```bash
   openssl rand -base64 32
   ```

2. **Update NEXTAUTH_URL**: Set to your production domain

3. **Database**: Consider using a production database instead of SQLite

4. **Build the application**:
   ```bash
   npm run build
   npm start
   ```

## License

MIT
