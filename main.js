const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

// Keep a global reference of the window object
let mainWindow;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
    frame: true,
    resizable: true,
    show: false, // Don't show until ready
    center: true, // Center the window on screen
    icon: path.join(__dirname, "assets", "icon.png"), // Add icon if available
    titleBarStyle: "default",
    title: "BetOven",
    backgroundColor: "#ffffff",
    transparent: false,
    hasShadow: true,
    thickFrame: false,
    webSecurity: false,
  });

  // Load the index.html file
  mainWindow.loadFile("index.html");

  // Show window when ready to prevent visual flash
  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  // Open DevTools in development
  if (process.env.NODE_ENV === "development") {
    mainWindow.webContents.openDevTools();
  }

  // Handle window closed
  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  // Handle window controls
  mainWindow.on("maximize", () => {
    console.log("Window maximized");
  });

  mainWindow.on("unmaximize", () => {
    console.log("Window unmaximized");
  });

  mainWindow.on("minimize", () => {
    console.log("Window minimized");
  });
}

// This method will be called when Electron has finished initialization
app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on("window-all-closed", () => {
  // On macOS, keep app running even when all windows are closed
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  // On macOS, re-create window when dock icon is clicked
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Security: Prevent new window creation
app.on("web-contents-created", (event, contents) => {
  contents.on("new-window", (event, navigationUrl) => {
    event.preventDefault();
    console.log("Blocked new window to:", navigationUrl);
  });
});

// Function to navigate to dashboard
function navigateToDashboard() {
  try {
    if (mainWindow) {
      console.log("Starting navigation to dashboard...");

      // Hide the menu bar for dashboard
      mainWindow.setMenuBarVisibility(false);

      // Load the dashboard file
      console.log("Loading dashboard.html...");
      mainWindow.loadFile("dashboard.html");

      // Maximize window for dashboard
      console.log("Maximizing window...");
      mainWindow.maximize();

      console.log("Dashboard navigation completed successfully");
    } else {
      console.error("mainWindow is not available");
      throw new Error("Main window is not available");
    }
  } catch (error) {
    console.error("Error in navigateToDashboard:", error);
    throw error;
  }
}

// IPC handlers for login functionality
ipcMain.handle("login-attempt", async (event, credentials) => {
  try {
    // Simulate authentication logic
    const { username, password } = credentials;

    // Basic validation
    if (!username || !password) {
      throw new Error("Username and password are required");
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // For demo purposes, accept any non-empty credentials
    if (username.length > 0 && password.length >= 6) {
      return {
        success: true,
        message: "Login successful",
        user: {
          id: 1,
          username: username,
          email: `${username}@example.com`,
        },
      };
    } else {
      throw new Error("Invalid credentials");
    }
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
});

// IPC handler for navigation to dashboard
ipcMain.handle("navigate-to-dashboard", async (event) => {
  try {
    navigateToDashboard();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// IPC handlers for window controls
ipcMain.handle("minimize-window", async (event) => {
  try {
    if (mainWindow) {
      mainWindow.minimize();
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("toggle-maximize", async (event) => {
  try {
    if (mainWindow) {
      if (mainWindow.isMaximized()) {
        mainWindow.unmaximize();
      } else {
        mainWindow.maximize();
      }
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("close-window", async (event) => {
  try {
    if (mainWindow) {
      mainWindow.close();
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Handle app protocol for deep linking (if needed)
app.setAsDefaultProtocolClient("betoven");

// Handle certificate errors (for development)
app.on(
  "certificate-error",
  (event, webContents, url, error, certificate, callback) => {
    if (process.env.NODE_ENV === "development") {
      // In development, ignore certificate errors
      event.preventDefault();
      callback(true);
    } else {
      // In production, use default behavior
      callback(false);
    }
  }
);

// Export for testing
module.exports = { createWindow, navigateToDashboard };
