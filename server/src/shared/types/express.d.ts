// Extend Express Request to include custom properties.
// Add fields here as you build auth, etc.

declare namespace Express {
  interface Request {
    userId?: string;
  }
}
