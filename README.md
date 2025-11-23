# React Redux & JWT Authentication Demo

A comprehensive demonstration application showcasing React Redux state management and JSON Web Token (JWT) authentication concepts.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Redux Concepts Demonstrated](#redux-concepts-demonstrated)
- [JWT Authentication](#jwt-authentication)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Redux Core Concepts Explained](#redux-core-concepts-explained)
- [JWT Implementation Details](#jwt-implementation-details)
- [Screenshots](#screenshots)
- [Technologies Used](#technologies-used)

## Overview

This application demonstrates the core concepts of Redux state management and JWT-based authentication in a React application. It provides an interactive learning experience with:

- **Redux State Management**: Complete implementation of Redux store, reducers, actions, and dispatch
- **JWT Authentication**: Secure token-based authentication flow
- **Protected Routes**: Route protection using authentication state
- **Interactive Demo**: Hands-on counter application to visualize Redux concepts

## Features

- JWT-based user authentication
- Redux Toolkit for state management
- Protected routes with authentication checks
- Real-time state visualization
- Modern, responsive UI design
- Action history tracking
- State persistence with localStorage

## Redux Concepts Demonstrated

This application demonstrates all six core Redux concepts:

### 0 - State
The single source of truth for your application data. In this app:
- **Authentication State**: User info, JWT token, authentication status
- **Counter State**: Current counter value and action history

**Location**: `src/store/slices/authSlice.js` and `src/store/slices/counterSlice.js`

### 1 - Store
The centralized container that holds the entire application state.

**Location**: `src/store/store.js`

```javascript
export const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer
  }
})
```

### 2 - Reducer
Pure functions that specify how the state updates in response to actions.

**Location**: `src/store/slices/counterSlice.js`

```javascript
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    }
  }
})
```

### 3 - Action
Plain JavaScript objects that describe what happened in the application.

**Location**: `src/store/slices/counterSlice.js`

```javascript
// Action creators
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions

// Actions are automatically created by Redux Toolkit
// Example: { type: 'counter/increment' }
```

### 4 - Dispatch
The method used to send actions to the Redux store to update the state.

**Location**: `src/components/ReduxDemo.jsx`

```javascript
const dispatch = useDispatch()

// Dispatch an action
dispatch(increment())
dispatch(incrementByAmount(5))
```

### 5 - Subscribe
Allows you to register callbacks that are called whenever the store state changes.

**Location**: `src/components/ReduxDemo.jsx`

```javascript
useEffect(() => {
  const unsubscribe = store.subscribe(() => {
    const currentState = store.getState()
    console.log('Store state changed:', currentState)
  })
  
  return () => unsubscribe()
}, [])
```

## JWT Authentication

### What is JWT?

JSON Web Token (JWT) is a compact, URL-safe token format used for securely transmitting information between parties. It consists of three parts:

1. **Header**: Contains token type and signing algorithm
2. **Payload**: Contains claims (user data, expiration, etc.)
3. **Signature**: Used to verify the token hasn't been tampered with

### JWT Flow in This Application

1. **Login**: User provides credentials
2. **Token Generation**: Server generates JWT token with user information
3. **Token Storage**: Token stored in localStorage and Redux state
4. **Token Validation**: Token validated on each protected route access
5. **Token Expiration**: Expired tokens are automatically removed

### Implementation Details

**Location**: `src/services/authService.js`

- Token generation and validation
- User authentication
- Session restoration from localStorage

**Location**: `src/store/slices/authSlice.js`

- Redux state management for authentication
- Actions: `loginStart`, `loginSuccess`, `loginFailure`, `logout`, `restoreSession`

## Project Structure

```
react-redux-jwt-demo/
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Login component with JWT authentication
│   │   ├── Dashboard.jsx          # Protected dashboard showing user info
│   │   ├── ReduxDemo.jsx          # Interactive Redux concepts demonstration
│   │   ├── ProtectedRoute.jsx     # Route protection component
│   │   └── *.css                  # Component styles
│   ├── store/
│   │   ├── store.js               # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js       # Authentication state slice
│   │       └── counterSlice.js    # Counter state slice
│   ├── services/
│   │   └── authService.js         # JWT authentication service
│   ├── App.jsx                    # Main app component with routing
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd week10
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Login Credentials

The application includes demo users:

- **Admin User**
  - Username: `admin`
  - Password: `admin123`

- **Regular User**
  - Username: `user`
  - Password: `user123`

### Application Flow

1. **Login Page**: Enter credentials to authenticate
2. **Dashboard**: View user information and JWT token details
3. **Redux Demo**: Interactive demonstration of Redux concepts
   - Use counter buttons to dispatch actions
   - View action history
   - See real-time state updates
   - Check browser console for subscription logs

### Key Interactions

- **Increment/Decrement**: Dispatch actions to update counter state
- **Action History**: View all dispatched actions with timestamps
- **State Display**: See current Redux state in JSON format
- **Console Logs**: Monitor store subscriptions in browser console

## Redux Core Concepts Explained

### State (0)
State is the data that drives your application. In Redux, all state is stored in a single object tree called the store. This makes it easy to:
- Debug applications
- Implement features like undo/redo
- Persist state to localStorage
- Share state between components

### Store (1)
The Redux store is the single source of truth. It:
- Holds the application state
- Allows access to state via `getState()`
- Allows state to be updated via `dispatch(action)`
- Registers listeners via `subscribe(listener)`

### Reducer (2)
Reducers are pure functions that:
- Take the current state and an action as arguments
- Return a new state object
- Never mutate the original state
- Must be synchronous

### Action (3)
Actions are plain objects that:
- Have a `type` property describing what happened
- May have a `payload` property with additional data
- Are created by action creator functions
- Are the only way to trigger state changes

### Dispatch (4)
Dispatch is the process of:
- Sending an action to the store
- Triggering the reducer to compute new state
- Notifying all subscribers of the state change

### Subscribe (5)
Subscription allows you to:
- Listen to store changes
- Execute callbacks when state updates
- Clean up listeners when components unmount

## JWT Implementation Details

### Token Structure

The JWT token in this application contains:
- **User ID**: Unique identifier
- **Username**: User's username
- **Email**: User's email address
- **Role**: User's role (admin/user)
- **Issued At (iat)**: Token creation timestamp
- **Expiration (exp)**: Token expiration timestamp

### Security Features

- **Token Validation**: Tokens are validated on each request
- **Expiration Check**: Expired tokens are automatically rejected
- **Secure Storage**: Tokens stored in localStorage (in production, consider httpOnly cookies)
- **Session Restoration**: Valid tokens are restored on app reload

### Authentication Flow

```
User Login
    ↓
Validate Credentials
    ↓
Generate JWT Token
    ↓
Store Token (localStorage + Redux)
    ↓
Protect Routes
    ↓
Validate Token on Route Access
    ↓
Logout (Clear Token)
```

## Screenshots

### Login Page
The login page demonstrates JWT authentication with demo credentials.

### Dashboard
The dashboard shows:
- User information from JWT token
- Token payload structure
- Redux state access demonstration

### Redux Demo Page
Interactive demonstration of all Redux concepts:
- Counter with increment/decrement
- Action history tracking
- Real-time state display
- Store subscription logs

## Technologies Used

- **React 18**: UI library
- **Redux Toolkit**: State management
- **React Redux**: React bindings for Redux
- **React Router DOM**: Client-side routing
- **Vite**: Build tool and dev server
- **JWT**: JSON Web Token for authentication

## Key Files Explained

### `src/store/store.js`
Configures the Redux store with all reducers. This is where the centralized state container is created.

### `src/store/slices/authSlice.js`
Manages authentication state including:
- User information
- JWT token
- Authentication status
- Loading and error states

### `src/store/slices/counterSlice.js`
Manages counter state for demonstration purposes:
- Counter value
- Action history

### `src/services/authService.js`
Handles JWT operations:
- Token generation
- Token validation
- User authentication
- Session management

### `src/components/ReduxDemo.jsx`
Interactive component demonstrating all Redux concepts with:
- State access via `useSelector`
- Action dispatching via `useDispatch`
- Store subscription example
- Real-time state visualization

## Learning Outcomes

After exploring this application, you should understand:

1. **Redux Architecture**: How Redux manages application state
2. **State Management**: Centralized vs. local component state
3. **Action-Dispatch-Reducer Pattern**: The unidirectional data flow
4. **JWT Authentication**: Token-based authentication flow
5. **Protected Routes**: Securing routes with authentication
6. **Redux Toolkit**: Modern Redux development patterns

## Data Flow

```
Component
    ↓
Dispatch Action
    ↓
Reducer Processes Action
    ↓
New State Created
    ↓
Store Updates
    ↓
Subscribers Notified
    ↓
Components Re-render
```

## Important Notes

- This is a **demonstration application** for learning purposes
- JWT tokens are simplified for demo (production should use proper signing)
- Authentication is simulated (no real backend)
- In production, use secure token storage methods
- Always validate tokens on the server side

## License

This project is created for educational purposes.

## Author

Created as part of COMP3123 Week 10 - Self Directed Research and Innovation Exercises

---

**Happy Learning!**

