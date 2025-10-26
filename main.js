const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

// Keep a global reference of the window object
let mainWindow;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 500,
    height: 700,
    minWidth: 400,
    minHeight: 600,
    center: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, "src/renderer/preload.js"),
    },
    show: false, // Don't show until ready
    titleBarStyle: "default",
  });

  // Load the login page
  mainWindow.loadFile(path.join(__dirname, "src/renderer/pages/login.html"));

  // Show window when ready to prevent visual flash
  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  // Handle window closed
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// This method will be called when Electron has finished initialization
app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle("login-attempt", async (event, credentials) => {
  // Simple validation - replace with actual authentication
  const { username, password } = credentials;

  if (username && password && username.length >= 3 && password.length >= 6) {
    return { success: true, message: "Login successful" };
  } else {
    return { success: false, message: "Invalid credentials" };
  }
});

ipcMain.handle("navigate-to-dashboard", async () => {
  if (mainWindow) {
    mainWindow.loadFile(
      path.join(__dirname, "src/renderer/pages/dashboard.html")
    );

    // Resize window for dashboard
    mainWindow.setSize(1200, 800);
    mainWindow.center();

    return { success: true };
  }
  return { success: false };
});

ipcMain.handle("window-control", async (event, action) => {
  if (mainWindow) {
    switch (action) {
      case "minimize":
        mainWindow.minimize();
        break;
      case "maximize":
        if (mainWindow.isMaximized()) {
          mainWindow.unmaximize();
        } else {
          mainWindow.maximize();
        }
        break;
      case "close":
        mainWindow.close();
        break;
    }
    return { success: true };
  }
  return { success: false };
});
