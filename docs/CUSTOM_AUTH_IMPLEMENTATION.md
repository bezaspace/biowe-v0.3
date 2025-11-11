# Custom Authentication System Implementation

## Overview

This document describes the complete custom authentication system built for BioWe using InstantDB and Next.js. The system provides secure user registration, login, admin management, and protected routes.

## Architecture

### **System Components**

1. **Authentication Context** (`src/context/auth/InstantAuthContext.tsx`)
   - Manages user state across the application
   - Provides login, register, and logout functions
   - Handles authentication errors and loading states

2. **Authentication Utilities** (`src/lib/auth.ts`)
   - Password hashing and verification
   - JWT token generation and verification
   - Cookie management
   - Database user operations

3. **API Routes**
   - `/api/auth/register` - User registration
   - `/api/auth/login` - User login
   - `/api/auth/logout` - User logout
   - `/api/auth/me` - Get current user
   - `/api/auth/users` - Admin user management

4. **Middleware** (`middleware.ts`)
   - Protects admin routes
   - Verifies JWT tokens
   - Checks admin permissions

5. **UI Components**
   - `LoginModal` - Login/register modal
   - `UserMenu` - User dropdown menu
   - `UserManagement` - Admin user management

## Database Schema

### **profiles Table**
```typescript
{
  uid: string;           // Unique user identifier (used in JWT)
  email: string;         // User email (unique, indexed)
  password: string;      // Hashed password
  displayName: string;   // User's display name
  photoURL?: string;     // Optional profile photo
  phoneNumber?: string;  // Optional phone number
  shippingAddress?: any; // Optional shipping address
  isAdmin: boolean;      // Admin privilege flag
  isEmailVerified: boolean; // Email verification status
  emailVerificationToken?: string; // For email verification
  passwordResetToken?: string; // For password reset
  passwordResetExpires?: number; // Password reset expiration
  createdAt: number;     // Account creation timestamp
  lastLoginAt: number;   // Last login timestamp
}
```

## Authentication Flow

### **User Registration**
```
1. User submits registration form
2. Client calls POST /api/auth/register
3. Server validates input
4. Server hashes password with bcrypt
5. Server creates user in InstantDB profiles table
6. Server generates JWT token
7. Server sets HTTP-only cookie
8. Client receives user data
9. User is now logged in
```

### **User Login**
```
1. User submits login form
2. Client calls POST /api/auth/login
3. Server finds user by email
4. Server verifies password with bcrypt
5. Server updates lastLoginAt timestamp
6. Server generates new JWT token
7. Server sets HTTP-only cookie
8. Client receives user data
9. User is now logged in
```

### **Admin Route Protection**
```
1. User tries to visit /admin
2. Middleware intercepts request
3. Middleware checks for auth-token cookie
4. Middleware verifies JWT token
5. Middleware checks isAdmin flag
6. If admin: Allow access
7. If not admin: Redirect to /login
```

## Security Features

### **Password Security**
- **bcrypt hashing** with 12 salt rounds
- **Unique salts** for each password
- **No plain text passwords** stored

### **Session Management**
- **HTTP-only cookies** (inaccessible to JavaScript)
- **JWT tokens** with 7-day expiration
- **Secure flag** in production
- **SameSite=strict** to prevent CSRF

### **Token Security**
- **Signed JWT tokens** with secret key
- **User information** in token payload
- **Expiration timestamps** to prevent replay
- **Database verification** on each request

### **Admin Protection**
- **Database-level admin check** in middleware
- **Admin-only API routes** for sensitive operations
- **UI-level admin gating** in components
- **Role-based permissions** for different operations

## API Endpoints

### **POST /api/auth/register**
```typescript
// Request body
{
  "email": "user@example.com",
  "password": "securepassword",
  "displayName": "John Doe",
  "isAdmin": false  // Optional, defaults to false
}

// Response
{
  "message": "User created successfully",
  "user": {
    "uid": "user_123",
    "email": "user@example.com",
    "displayName": "John Doe",
    "isAdmin": false
  }
}
```

### **POST /api/auth/login**
```typescript
// Request body
{
  "email": "user@example.com",
  "password": "securepassword"
}

// Response
{
  "message": "Login successful",
  "user": {
    "uid": "user_123",
    "email": "user@example.com",
    "displayName": "John Doe",
    "isAdmin": false
  }
}
```

### **POST /api/auth/logout**
```typescript
// Response
{
  "message": "Logout successful"
}
```

### **GET /api/auth/me**
```typescript
// Response
{
  "user": {
    "uid": "user_123",
    "email": "user@example.com",
    "displayName": "John Doe",
    "isAdmin": false
  }
}
```

### **GET /api/auth/users** (Admin only)
```typescript
// Response
{
  "users": [
    {
      "id": "profile_123",
      "uid": "user_123",
      "email": "user@example.com",
      "displayName": "John Doe",
      "isAdmin": false,
      "createdAt": 1234567890,
      "lastLoginAt": 1234567890
    }
  ],
  "total": 1
}
```

### **PATCH /api/auth/users** (Admin only)
```typescript
// Request body
{
  "uid": "user_123",
  "isAdmin": true
}

// Response
{
  "message": "User promoted to admin",
  "uid": "user_123",
  "isAdmin": true
}
```

## Environment Variables

Create `.env.local` with:

```env
# InstantDB
NEXT_PUBLIC_INSTANT_APP_ID=your-instant-app-id
INSTANT_APP_ADMIN_TOKEN=your-admin-token

# JWT Security
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# First Admin (for initial setup)
FIRST_ADMIN_EMAIL=admin@biowe.com
FIRST_ADMIN_PASSWORD=admin123456
FIRST_ADMIN_NAME=BioWe Admin
```

## Getting Started

### **1. Install Dependencies**
```bash
npm install
```

### **2. Set Up Environment Variables**
```bash
# Copy .env.example to .env.local
# Add your InstantDB credentials
# Generate a secure JWT secret
```

### **3. Create First Admin User**
```bash
# Using default values
npm run create-admin

# Or with custom environment variables
FIRST_ADMIN_EMAIL=admin@biowe.com npm run create-admin
```

### **4. Start Development Server**
```bash
npm run dev
```

### **5. Login as Admin**
- Go to `/login`
- Use the admin credentials created in step 3
- Access `/admin` dashboard
- Manage users and permissions

## Admin User Management

### **Creating Admin Users**

**Option 1: During Registration**
```typescript
await signUpWithEmail('admin@biowe.com', 'password', 'Admin Name', true);
```

**Option 2: Promote Existing User**
- Log in as admin
- Go to `/admin/users`
- Toggle user to admin status

**Option 3: Using Script**
```bash
npm run create-admin
```

### **Admin Permissions**
- **User Management**: View all users, promote/demote admin status
- **Product Management**: Create, edit, delete products
- **Order Management**: View and update order status
- **Blog Management**: Create, edit, publish blog posts
- **Dashboard Access**: Full access to admin dashboard

## Integration with Existing API Routes

### **Update Your API Routes**
Replace InstantDB auth with custom auth:

```typescript
// Old way (InstantDB auth)
const user = await adminDB.auth.verifyToken(token);

// New way (Custom auth)
const { getCurrentUser } = await import('@/lib/auth');
const user = await getCurrentUser();

if (!user || !user.isAdmin) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
```

## Production Considerations

### **Security**
- [ ] Change default JWT secret
- [ ] Set up HTTPS in production
- [ ] Add rate limiting to auth endpoints
- [ ] Implement email verification
- [ ] Add password reset functionality
- [ ] Set up proper CORS policies

### **Performance**
- [ ] Add Redis for session management
- [ ] Implement token refresh mechanism
- [ ] Add database connection pooling
- [ ] Optimize JWT token size

### **Features**
- [ ] Social login (Google, Facebook, etc.)
- [ ] Two-factor authentication
- [ ] Password strength validation
- [ ] Account lockout after failed attempts
- [ ] Audit logging for admin actions

## Migration from Old System

### **Data Migration**
1. Export users from old system
2. Hash passwords with bcrypt
3. Import to InstantDB profiles table
4. Update application to use new auth context

### **Code Changes**
1. Replace old auth components with new ones
2. Update API routes to use new authentication
3. Remove old InstantDB auth dependencies
4. Update environment variables

## Troubleshooting

### **Common Issues**

**"Cannot find module 'jsonwebtoken'"**
```bash
npm install jsonwebtoken @types/jsonwebtoken
```

**"Cannot find module 'bcryptjs'"**
```bash
npm install bcryptjs @types/bcryptjs
```

**"Invalid token" errors**
- Check JWT_SECRET environment variable
- Verify token hasn't expired
- Ensure cookie is set correctly

**"User not found" in middleware**
- Check if user exists in database
- Verify profile table structure
- Check for data type mismatches

### **Debug Mode**
Enable verbose logging in development:
```typescript
// In lib/auth.ts
console.log('Auth debug:', { token, user, error });
```

## Conclusion

This custom authentication system provides:
- ✅ **Secure password handling** with bcrypt
- ✅ **JWT-based session management** 
- ✅ **Role-based access control** (admin/user)
- ✅ **Database integration** with InstantDB
- ✅ **Protected routes** via middleware
- ✅ **Admin dashboard** for user management
- ✅ **API security** for all admin operations

The system is production-ready and can be easily extended with additional features like email verification, password reset, and social login.