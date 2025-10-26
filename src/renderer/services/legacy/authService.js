/**
 * Authentication Service
 * Handles user authentication, session management, and security
 */

class AuthService {
  constructor() {
    this.currentUser = null;
    this.isAuthenticated = false;
    this.sessionTimeout = 30 * 60 * 1000; // 30 minutes
    this.sessionTimer = null;
  }

  /**
   * Authenticate user with credentials
   * @param {string} username - User's username
   * @param {string} password - User's password
   * @returns {Promise<Object>} Authentication result
   */
  async authenticate(username, password) {
    try {
      // Validate input
      if (!username || !password) {
        throw new Error("Username and password are required");
      }

      if (username.length < 3) {
        throw new Error("Username must be at least 3 characters");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      // Simulate API call (replace with actual authentication)
      const result = await this.callAuthAPI(username, password);

      if (result.success) {
        this.currentUser = result.user;
        this.isAuthenticated = true;
        this.startSessionTimer();

        // Store session data
        this.storeSessionData(result.user);
      }

      return result;
    } catch (error) {
      console.error("Authentication error:", error);
      return {
        success: false,
        message: error.message,
      };
    }
  }

  /**
   * Simulate API call to authentication server
   * @param {string} username
   * @param {string} password
   * @returns {Promise<Object>}
   */
  async callAuthAPI(username, password) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Demo authentication logic with better error handling
    // In production, this would call your actual API

    // Check for specific demo credentials
    if (username === "admin" && password === "password123") {
      return {
        success: true,
        user: {
          id: 1,
          username: username,
          email: `${username}@betoven.com`,
          role: "admin",
          createdAt: new Date().toISOString(),
        },
        token: this.generateToken(username),
      };
    }

    // Check for demo user credentials
    if (username === "demo" && password === "demo123") {
      return {
        success: true,
        user: {
          id: 2,
          username: username,
          email: `${username}@betoven.com`,
          role: "user",
          createdAt: new Date().toISOString(),
        },
        token: this.generateToken(username),
      };
    }

    // Check for invalid username patterns
    if (username.includes(" ")) {
      throw new Error("Username cannot contain spaces");
    }

    // Check for common invalid usernames
    const invalidUsernames = ["test", "user", "guest", "anonymous"];
    if (invalidUsernames.includes(username.toLowerCase())) {
      throw new Error("This username is not allowed");
    }

    // Check for weak passwords
    if (
      password === "123456" ||
      password === "password" ||
      password === "qwerty"
    ) {
      throw new Error(
        "Password is too weak. Please choose a stronger password"
      );
    }

    // Check for valid format
    if (username.length >= 3 && password.length >= 6) {
      // Accept any valid format for demo
      return {
        success: true,
        user: {
          id: Math.floor(Math.random() * 1000),
          username: username,
          email: `${username}@betoven.com`,
          role: "user",
          createdAt: new Date().toISOString(),
        },
        token: this.generateToken(username),
      };
    } else {
      throw new Error("Invalid credentials");
    }
  }

  /**
   * Generate a simple token (in production, use JWT)
   * @param {string} username
   * @returns {string}
   */
  generateToken(username) {
    const timestamp = Date.now();
    return btoa(`${username}:${timestamp}:${Math.random()}`);
  }

  /**
   * Store session data in localStorage
   * @param {Object} user
   */
  storeSessionData(user) {
    const sessionData = {
      user: user,
      timestamp: Date.now(),
      isAuthenticated: true,
    };

    localStorage.setItem("betoven_session", JSON.stringify(sessionData));
  }

  /**
   * Load session data from localStorage
   * @returns {Object|null}
   */
  loadSessionData() {
    try {
      const sessionData = localStorage.getItem("betoven_session");
      if (sessionData) {
        const parsed = JSON.parse(sessionData);

        // Check if session is still valid (24 hours)
        const sessionAge = Date.now() - parsed.timestamp;
        if (sessionAge < 24 * 60 * 60 * 1000) {
          this.currentUser = parsed.user;
          this.isAuthenticated = parsed.isAuthenticated;
          this.startSessionTimer();
          return parsed;
        } else {
          this.clearSession();
        }
      }
    } catch (error) {
      console.error("Error loading session:", error);
      this.clearSession();
    }
    return null;
  }

  /**
   * Start session timeout timer
   */
  startSessionTimer() {
    if (this.sessionTimer) {
      clearTimeout(this.sessionTimer);
    }

    this.sessionTimer = setTimeout(() => {
      this.logout();
    }, this.sessionTimeout);
  }

  /**
   * Logout user and clear session
   */
  logout() {
    this.currentUser = null;
    this.isAuthenticated = false;

    if (this.sessionTimer) {
      clearTimeout(this.sessionTimer);
      this.sessionTimer = null;
    }

    this.clearSession();
  }

  /**
   * Clear session data from localStorage
   */
  clearSession() {
    localStorage.removeItem("betoven_session");
  }

  /**
   * Get current user
   * @returns {Object|null}
   */
  getCurrentUser() {
    return this.currentUser;
  }

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isUserAuthenticated() {
    return this.isAuthenticated;
  }

  /**
   * Validate session on app start
   * @returns {boolean}
   */
  validateSession() {
    const sessionData = this.loadSessionData();
    return sessionData !== null;
  }
}

// Export singleton instance
const authService = new AuthService();
module.exports = authService;
