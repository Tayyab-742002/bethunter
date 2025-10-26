// Dashboard functionality
document.addEventListener("DOMContentLoaded", function () {
  // Tab navigation
  const tabs = document.querySelectorAll(".tab");
  const tabContents = document.querySelectorAll(".tab-content");
  let currentTab = "stats";

  // Tab switching with slide animation
  function switchTab(targetTab) {
    console.log("Switching to tab:", targetTab);

    const targetIndex = Array.from(tabs).findIndex(
      (tab) => tab.dataset.tab === targetTab
    );
    const currentIndex = Array.from(tabs).findIndex((tab) =>
      tab.classList.contains("active")
    );

    // Remove active class from all tabs and contents
    tabs.forEach((tab) => tab.classList.remove("active"));
    tabContents.forEach((content) => content.classList.remove("active"));

    // Add active class to target tab
    const targetTabElement = document.querySelector(
      `[data-tab="${targetTab}"]`
    );
    const targetContent = document.getElementById(`${targetTab}-content`);

    console.log("Target tab element:", targetTabElement);
    console.log("Target content:", targetContent);

    if (targetTabElement && targetContent) {
      targetTabElement.classList.add("active");
      targetContent.classList.add("active");

      // Determine slide direction
      if (targetIndex > currentIndex) {
        targetContent.classList.add("slide-in-left");
      } else if (targetIndex < currentIndex) {
        targetContent.classList.add("slide-in-right");
      }

      // Remove animation class after animation completes
      setTimeout(() => {
        targetContent.classList.remove("slide-in-left", "slide-in-right");
      }, 300);

      currentTab = targetTab;
      console.log("Successfully switched to tab:", targetTab);
    } else {
      console.error("Failed to find tab elements for:", targetTab);
    }
  }

  // Add click event listeners to tabs
  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const targetTab = this.dataset.tab;
      switchTab(targetTab);
    });
  });

  // Title bar controls
  const minimizeBtn = document.getElementById("minimizeBtn");
  const maximizeBtn = document.getElementById("maximizeBtn");
  const closeBtn = document.getElementById("closeBtn");

  // Button functionality
  const logoutBtn = document.getElementById("logoutBtn");
  const startBtn = document.getElementById("startBtn");
  const saveBtn = document.getElementById("saveBtn");
  const addBtn = document.getElementById("addBtn");
  const deleteBtn = document.getElementById("deleteBtn");
  const uploadBtn = document.getElementById("uploadBtn");
  const rotateBtn = document.getElementById("rotateBtn");
  const itBtn = document.getElementById("itBtn");
  const helpBtn = document.getElementById("helpBtn");
  const resetBtn = document.querySelector(".reset-btn");

  // Title bar controls
  minimizeBtn.addEventListener("click", function () {
    if (typeof require !== "undefined") {
      const { ipcRenderer } = require("electron");
      ipcRenderer.invoke("minimize-window");
    }
  });

  maximizeBtn.addEventListener("click", function () {
    if (typeof require !== "undefined") {
      const { ipcRenderer } = require("electron");
      ipcRenderer.invoke("toggle-maximize");
    }
  });

  closeBtn.addEventListener("click", function () {
    if (typeof require !== "undefined") {
      const { ipcRenderer } = require("electron");
      ipcRenderer.invoke("close-window");
    }
  });

  // Logout functionality
  logoutBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to logout?")) {
      // Clear session and redirect to login
      localStorage.removeItem("betoven_session");
      window.location.href = "index.html";
    }
  });

  // Start/Stop button toggle
  let isRunning = false;
  startBtn.addEventListener("click", function () {
    isRunning = !isRunning;

    if (isRunning) {
      this.textContent = "Stop";
      this.style.backgroundColor = "#ef4444";
      this.style.color = "white";

      // Update status indicator
      const statusIndicator = document.querySelector(".status-indicator");
      statusIndicator.classList.remove("stopped");
      statusIndicator.classList.add("running");

      // Update status text
      const statusText = statusIndicator.nextElementSibling;
      statusText.textContent = "Running";

      console.log("Bot started");
    } else {
      this.textContent = "Start";
      this.style.backgroundColor = "white";
      this.style.color = "#1E90FF";

      // Update status indicator
      const statusIndicator = document.querySelector(".status-indicator");
      statusIndicator.classList.remove("running");
      statusIndicator.classList.add("stopped");

      // Update status text
      const statusText = statusIndicator.nextElementSibling;
      statusText.textContent = "Stopped";

      console.log("Bot stopped");
    }
  });

  // Save button
  saveBtn.addEventListener("click", function () {
    console.log("Save clicked");
    // Add save functionality here
    showNotification("Settings saved successfully!", "success");
  });

  // Action buttons
  addBtn.addEventListener("click", function () {
    console.log("Add clicked");
    showNotification("Add functionality will be implemented", "info");
  });

  deleteBtn.addEventListener("click", function () {
    console.log("Delete clicked");
    showNotification("Delete functionality will be implemented", "info");
  });

  uploadBtn.addEventListener("click", function () {
    console.log("Upload clicked");
    showNotification("Upload functionality will be implemented", "info");
  });

  rotateBtn.addEventListener("click", function () {
    console.log("Rotate/Undo clicked");
    showNotification("Rotate/Undo functionality will be implemented", "info");
  });

  // Right side buttons
  itBtn.addEventListener("click", function () {
    console.log("IT button clicked");
    showNotification("IT settings will be implemented", "info");
  });

  helpBtn.addEventListener("click", function () {
    console.log("Help button clicked");
    showNotification("Help documentation will be available soon", "info");
  });

  // Reset button
  resetBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to reset all notifications?")) {
      console.log("Reset clicked");
      showNotification("Notifications reset successfully", "success");
    }
  });

  // Profile dropdown
  const profileDropdown = document.getElementById("profileDropdown");
  profileDropdown.addEventListener("change", function () {
    console.log("Profile changed to:", this.value);
    showNotification(`Profile switched to ${this.value}`, "info");
  });

  // Notification system
  function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            padding: 12px 16px;
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            border-left: 4px solid ${
              type === "success"
                ? "#10b981"
                : type === "error"
                ? "#ef4444"
                : "#3b82f6"
            };
        `;

    notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="color: #374151; font-size: 14px; font-weight: 500;">${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: #6b7280; cursor: pointer; font-size: 16px;">×</button>
            </div>
        `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
    }, 10);

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }, 3000);
  }

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    // Escape key to stop bot
    if (e.key === "Escape" && isRunning) {
      startBtn.click();
    }

    // Ctrl+S to save
    if (e.ctrlKey && e.key === "s") {
      e.preventDefault();
      saveBtn.click();
    }

    // Number keys for tab switching
    if (e.key >= "1" && e.key <= "6") {
      const tabIndex = parseInt(e.key) - 1;
      const tabNames = [
        "stats",
        "history",
        "activity",
        "bookies",
        "schedules",
        "proxies",
      ];
      if (tabNames[tabIndex]) {
        switchTab(tabNames[tabIndex]);
      }
    }
  });

  // Initialize dashboard
  console.log("Dashboard initialized");
  showNotification("Welcome to BetOven Dashboard!", "success");
});
