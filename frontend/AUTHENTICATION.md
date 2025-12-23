# Authentication System Documentation

## Overview
The UltraStock AI application now includes a **localStorage-based authentication system** where user credentials (email and password) are stored directly in the browser's localStorage.

## Where User Credentials Are Saved

### Storage Location
User credentials are saved in your **browser's localStorage** with the key `'users'`.

### Storage Format
```javascript
// localStorage key: 'users'
// Value: JSON array of user objects
[
  {
    "id": "user_1234567890",
    "email": "user@example.com",
    "password": "userpassword123",
    "fullName": "John Doe",
    "createdAt": "2024-01-15T10:30:45.123Z"
  },
  {
    "id": "user_0987654321",
    "email": "admin@example.com",
    "password": "admin123",
    "fullName": "Admin User",
    "createdAt": "2024-01-16T14:20:30.456Z"
  }
]
```

## How to View Stored Credentials

### Method 1: Using Browser DevTools
1. **Open your browser's Developer Tools**:
   - Chrome/Edge: Press `F12` or `Ctrl+Shift+I`
   - Firefox: Press `F12` or `Ctrl+Shift+K`

2. **Navigate to the Application/Storage tab**:
   - Chrome/Edge: Click "Application" tab → "Local Storage" → "http://localhost:3000"
   - Firefox: Click "Storage" tab → "Local Storage" → "http://localhost:3000"

3. **Find the 'users' key**:
   - You'll see a key named `users`
   - The value shows the JSON string with all registered users

4. **View the data**:
   - Click on the `users` key to see all stored user information
   - Email addresses and passwords are visible in plain text

### Method 2: Using Browser Console
1. **Open Developer Tools Console**:
   - Press `F12` and click "Console" tab

2. **Run this command**:
   ```javascript
   JSON.parse(localStorage.getItem('users'))
   ```

3. **View the output**:
   - All registered users with their email and password will be displayed

### Method 3: Using the Admin Page
1. **Navigate to the Admin page** in your application:
   - Go to `http://localhost:3000/admin`
   - Or click "Admin" in the sidebar menu

2. **View all users**:
   - All registered users are displayed in cards
   - Email addresses are visible
   - Passwords are hidden by default but can be toggled visible using the eye icon

## Files Involved in Authentication

### 1. `frontend/src/utils/auth.js`
**Purpose**: Core authentication utility functions

**Key Functions**:
- `getAllUsers()` - Retrieves all users from localStorage
- `registerUser(email, password, fullName)` - Saves new user to localStorage
- `loginUser(email, password)` - Validates credentials and logs in
- `getCurrentUser()` - Gets currently logged-in user from sessionStorage
- `logoutUser()` - Clears current session
- `viewAllUsers()` - Returns all users for admin viewing

**Storage Details**:
```javascript
// Stores users in localStorage
localStorage.setItem('users', JSON.stringify(users))

// Stores current user in sessionStorage
sessionStorage.setItem('currentUser', JSON.stringify(user))
```

### 2. `frontend/src/pages/Register.jsx`
**Purpose**: User registration interface

**How it saves data**:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  const success = registerUser(
    formData.email, 
    formData.password, 
    formData.fullName
  )
  // This calls auth.js which saves to localStorage
}
```

### 3. `frontend/src/pages/Login.jsx`
**Purpose**: User login interface

**How it retrieves data**:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  const user = loginUser(formData.email, formData.password)
  // This calls auth.js which checks against localStorage
}
```

### 4. `frontend/src/pages/Admin.jsx`
**Purpose**: Admin panel to view all users

**How it displays data**:
```javascript
const [users, setUsers] = useState([])

useEffect(() => {
  const allUsers = viewAllUsers()
  setUsers(allUsers)
}, [])
// Displays all users from localStorage
```

### 5. `frontend/src/components/Header.jsx`
**Purpose**: Displays current logged-in user

**How it shows current user**:
```javascript
const currentUser = getCurrentUser()
// Shows: {currentUser.fullName} ({currentUser.email})
```

## Testing the Authentication System

### Step 1: Register a New User
1. Go to `http://localhost:3000/register`
2. Fill in the form:
   - Full Name: `Test User`
   - Email: `test@example.com`
   - Password: `test123`
   - Confirm Password: `test123`
3. Click "Create Account"
4. **Result**: User is saved to localStorage

### Step 2: View the Saved Data
**Option A - Browser DevTools**:
1. Press `F12`
2. Go to Application → Local Storage → http://localhost:3000
3. Find the `users` key
4. You'll see: `[{"id":"user_...","email":"test@example.com","password":"test123","fullName":"Test User","createdAt":"..."}]`

**Option B - Console**:
1. Press `F12` and go to Console tab
2. Type: `JSON.parse(localStorage.getItem('users'))`
3. Press Enter
4. You'll see the array with your user data

**Option C - Admin Page**:
1. Login with your credentials
2. Navigate to `/admin`
3. You'll see all registered users
4. Click the eye icon to reveal passwords

### Step 3: Login with the User
1. Go to `http://localhost:3000/login`
2. Enter:
   - Email: `test@example.com`
   - Password: `test123`
3. Click "Sign In"
4. **Result**: You'll be logged in and redirected to dashboard
5. **Current user stored in**: sessionStorage (key: `currentUser`)

### Step 4: View Current User
**In the application**:
- Look at the top-right header
- You'll see: "Test User (test@example.com)"

**In console**:
```javascript
JSON.parse(sessionStorage.getItem('currentUser'))
```

## Security Notice ⚠️

### ⚠️ THIS IS A DEMO/DEVELOPMENT SYSTEM ONLY ⚠️

**DO NOT USE IN PRODUCTION!**

**Security Issues**:
1. **Plain Text Passwords**: Passwords are stored in plain text without encryption
2. **Client-Side Storage**: All data is stored in the browser, accessible to anyone with access to the computer
3. **No Backend Validation**: No server-side authentication or validation
4. **No Password Hashing**: Passwords should be hashed (bcrypt, argon2) before storage
5. **No HTTPS**: Data transmitted without encryption in development
6. **XSS Vulnerabilities**: localStorage data can be accessed via JavaScript injection

### For Production, You Need:
1. **Backend API**: Node.js/Express, Python/Flask, etc.
2. **Database**: MongoDB, PostgreSQL, MySQL
3. **Password Hashing**: bcrypt, argon2, scrypt
4. **JWT Tokens**: For secure session management
5. **HTTPS**: Encrypted data transmission
6. **Rate Limiting**: Prevent brute force attacks
7. **CSRF Protection**: Cross-Site Request Forgery protection
8. **Input Validation**: Server-side validation and sanitization

## Data Persistence

### When Data is Saved
- **Registration**: Immediately when "Create Account" is clicked
- **Login**: Current user saved to sessionStorage on successful login

### When Data is Cleared
- **Logout**: Current user removed from sessionStorage
- **Browser Cache Clear**: All localStorage data deleted
- **Incognito/Private Mode**: Data not persisted after closing window

### Data Survival
- ✅ **Survives**: Page refresh, browser restart (localStorage)
- ❌ **Doesn't Survive**: Cache clear, different browser, different computer
- ⚠️ **Session Only**: currentUser in sessionStorage (cleared when tab closes)

## API Reference

### `registerUser(email, password, fullName)`
**Storage**: Adds user to localStorage `users` array  
**Returns**: `true` on success, throws error if user exists  
**Example**:
```javascript
import { registerUser } from './utils/auth'
registerUser('user@example.com', 'password123', 'John Doe')
```

### `loginUser(email, password)`
**Storage**: Saves current user to sessionStorage `currentUser`  
**Returns**: User object on success, throws error if invalid  
**Example**:
```javascript
import { loginUser } from './utils/auth'
const user = loginUser('user@example.com', 'password123')
```

### `getCurrentUser()`
**Reads From**: sessionStorage `currentUser`  
**Returns**: Current user object or null  
**Example**:
```javascript
import { getCurrentUser } from './utils/auth'
const user = getCurrentUser()
console.log(user.email) // 'user@example.com'
```

### `viewAllUsers()`
**Reads From**: localStorage `users`  
**Returns**: Array of all registered users  
**Example**:
```javascript
import { viewAllUsers } from './utils/auth'
const allUsers = viewAllUsers()
console.log(allUsers.length) // Number of registered users
```

### `logoutUser()`
**Clears**: sessionStorage `currentUser`  
**Returns**: void  
**Example**:
```javascript
import { logoutUser } from './utils/auth'
logoutUser()
```

## Common Questions

### Q: Can I export the user data?
**A**: Yes! Open browser console and run:
```javascript
// Copy all users as JSON
copy(localStorage.getItem('users'))
// Then paste into a text file
```

### Q: Can I import existing users?
**A**: Yes! Open browser console and run:
```javascript
const users = [
  {
    id: 'user_001',
    email: 'admin@example.com',
    password: 'admin123',
    fullName: 'Admin User',
    createdAt: new Date().toISOString()
  }
]
localStorage.setItem('users', JSON.stringify(users))
```

### Q: How do I reset/clear all users?
**A**: Open browser console and run:
```javascript
localStorage.removeItem('users')
sessionStorage.removeItem('currentUser')
```

### Q: Can other websites access this data?
**A**: No! localStorage is domain-specific. Only `http://localhost:3000` can access this data.

### Q: What happens if I clear browser cache?
**A**: All registered users will be deleted. You'll need to register again.

## Summary

✅ **User credentials are saved in**: Browser's localStorage (key: 'users')  
✅ **Current session saved in**: Browser's sessionStorage (key: 'currentUser')  
✅ **View credentials via**: Browser DevTools, Console, or Admin page  
✅ **Files handling auth**: auth.js, Login.jsx, Register.jsx, Admin.jsx, Header.jsx  
⚠️ **Security level**: Development/Demo only - NOT for production  
⚠️ **Passwords stored**: In plain text (visible to anyone with browser access)

---

**Next Steps for Production**:
1. Set up backend API (Node.js + Express)
2. Connect to database (MongoDB/PostgreSQL)
3. Implement bcrypt password hashing
4. Use JWT for authentication tokens
5. Add HTTPS and rate limiting
