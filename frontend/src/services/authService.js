/**
 * Authentication service boundary.
 *
 * Currently simulated through AuthContext + localStorage for frontend-first UI testing.
 * In Phase 2C (after user approval), Firebase Authentication (Email/Password Sign Up,
 * Login, Logout, and onAuthStateChanged) will plug in here without changing page UI.
 */

export const AUTH_PROVIDER_MODE = 'mock'
