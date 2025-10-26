// Activity Component JavaScript
class ActivityComponent {
  constructor() {
    this.data = {
      activities: [],
      filters: {
        type: "all",
        timeRange: "today",
      },
      stats: {
        totalActivities: 0,
        successRate: 0,
        errorRate: 0,
        avgResponseTime: 0,
      },
      isPaused: false,
    };
    this.init();
  }

  init() {
    this.loadData();
    this.bindEvents();
    this.updateDisplay();
    this.startRealTimeUpdates();
  }

  loadData() {
    // Mock data - replace with API calls later
    this.data.activities = [
      {
        time: "14:32:15",
        icon: "ℹ️",
        message:
          "Successfully placed bet on Arsenal vs Chelsea (Over 2.5) - Stake: €100",
        status: "success",
        type: "betting",
      },
      {
        time: "14:28:42",
        icon: "⚠️",
        message:
          "Low balance warning on William Hill account - Current: €45.20",
        status: "warning",
        type: "monitoring",
      },
      {
        time: "14:25:18",
        icon: "❌",
        message:
          "Failed to place bet on Betfair - Account temporarily suspended",
        status: "error",
        type: "betting",
      },
      {
        time: "14:20:33",
        icon: "✅",
        message: "Login successful to 1XBETIT account",
        status: "success",
        type: "login",
      },
      {
        time: "14:15:07",
        icon: "💰",
        message:
          "Arbitrage opportunity detected: Liverpool vs Man City - Profit: €12.50",
        status: "success",
        type: "arbitrage",
      },
      {
        time: "14:10:22",
        icon: "🔌",
        message: "Connection timeout to Paddy Power API",
        status: "error",
        type: "system",
      },
      {
        time: "14:05:45",
        icon: "🔄",
        message: "Odds updated for Tottenham vs Brighton - New odds: 1.95",
        status: "info",
        type: "odds",
      },
      {
        time: "14:00:12",
        icon: "🎯",
        message:
          "Bet won on Chelsea vs Arsenal (Both Teams Score) - Profit: €75",
        status: "success",
        type: "betting",
      },
    ];

    this.data.stats = {
      totalActivities: 1247,
      successRate: "94.2%",
      errorRate: "5.8%",
      avgResponseTime: "1.2s",
    };
  }

  bindEvents() {
    // Activity type filter
    const activityTypeFilter = document.getElementById("activityTypeFilter");
    if (activityTypeFilter) {
      activityTypeFilter.addEventListener("change", (e) =>
        this.filterByType(e.target.value)
      );
    }

    // Time filter
    const timeFilter = document.getElementById("timeFilter");
    if (timeFilter) {
      timeFilter.addEventListener("change", (e) =>
        this.filterByTime(e.target.value)
      );
    }

    // Clear button
    const clearBtn = document.getElementById("clearActivityBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => this.clearActivities());
    }

    // Pause button
    const pauseBtn = document.getElementById("pauseActivityBtn");
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => this.togglePause());
    }
  }

  updateDisplay() {
    this.updateActivityLog();
    this.updateStats();
  }

  updateActivityLog() {
    const activityLog = document.querySelector(".activity-log");
    if (!activityLog) return;

    activityLog.innerHTML = "";

    this.data.activities.forEach((activity) => {
      const entry = document.createElement("div");
      entry.className = `log-entry ${activity.status}`;
      entry.innerHTML = `
        <div class="log-time">${activity.time}</div>
        <div class="log-icon">${activity.icon}</div>
        <div class="log-message">${activity.message}</div>
        <div class="log-status">
          <span class="status-badge ${activity.status}">${activity.status}</span>
        </div>
      `;
      activityLog.appendChild(entry);
    });
  }

  updateStats() {
    const statItems = document.querySelectorAll(".activity-stats .stat-value");
    if (statItems.length >= 4) {
      statItems[0].textContent = this.data.stats.totalActivities;
      statItems[1].textContent = this.data.stats.successRate;
      statItems[2].textContent = this.data.stats.errorRate;
      statItems[3].textContent = this.data.stats.avgResponseTime;
    }
  }

  filterByType(type) {
    this.data.filters.type = type;
    this.applyFilters();
  }

  filterByTime(timeRange) {
    this.data.filters.timeRange = timeRange;
    this.applyFilters();
  }

  applyFilters() {
    let filteredActivities = [...this.data.activities];

    // Filter by type
    if (this.data.filters.type !== "all") {
      filteredActivities = filteredActivities.filter(
        (activity) => activity.type === this.data.filters.type
      );
    }

    // Filter by time (simplified - in real app, would filter by actual timestamps)
    if (this.data.filters.timeRange !== "all") {
      // Mock time filtering
      filteredActivities = filteredActivities.slice(0, 5); // Show only recent 5 for demo
    }

    this.updateActivityLogWithData(filteredActivities);
  }

  updateActivityLogWithData(activities) {
    const activityLog = document.querySelector(".activity-log");
    if (!activityLog) return;

    activityLog.innerHTML = "";

    activities.forEach((activity) => {
      const entry = document.createElement("div");
      entry.className = `log-entry ${activity.status}`;
      entry.innerHTML = `
        <div class="log-time">${activity.time}</div>
        <div class="log-icon">${activity.icon}</div>
        <div class="log-message">${activity.message}</div>
        <div class="log-status">
          <span class="status-badge ${activity.status}">${activity.status}</span>
        </div>
      `;
      activityLog.appendChild(entry);
    });
  }

  clearActivities() {
    if (confirm("Are you sure you want to clear all activities?")) {
      this.data.activities = [];
      this.updateActivityLog();
      this.showNotification("Activities cleared", "success");
    }
  }

  togglePause() {
    this.data.isPaused = !this.data.isPaused;
    const pauseBtn = document.getElementById("pauseActivityBtn");
    if (pauseBtn) {
      pauseBtn.textContent = this.data.isPaused ? "Resume" : "Pause";
    }
    this.showNotification(
      this.data.isPaused
        ? "Activity monitoring paused"
        : "Activity monitoring resumed",
      "info"
    );
  }

  addActivity(activity) {
    if (!this.data.isPaused) {
      this.data.activities.unshift(activity);
      // Keep only last 100 activities
      if (this.data.activities.length > 100) {
        this.data.activities = this.data.activities.slice(0, 100);
      }
      this.updateActivityLog();
    }
  }

  startRealTimeUpdates() {
    // Simulate real-time updates
    setInterval(() => {
      if (!this.data.isPaused) {
        // Add random activity for demo
        const activities = [
          "New odds detected for upcoming match",
          "Balance updated on Bet365 account",
          "Arbitrage opportunity found",
          "Bet placed successfully",
          "Account login successful",
        ];

        const randomActivity =
          activities[Math.floor(Math.random() * activities.length)];
        const now = new Date();
        const timeString = now.toTimeString().split(" ")[0];

        this.addActivity({
          time: timeString,
          icon: "📊",
          message: randomActivity,
          status: "info",
          type: "system",
        });
      }
    }, 10000); // Every 10 seconds
  }

  refreshData() {
    this.loadData();
    this.updateDisplay();
    this.showNotification("Activity data refreshed", "info");
  }

  showNotification(message, type) {
    if (typeof showNotification === "function") {
      showNotification(message, type);
    } else {
      console.log(`${type.toUpperCase()}: ${message}`);
    }
  }
}

// Export for use in dashboard
if (typeof module !== "undefined" && module.exports) {
  module.exports = ActivityComponent;
} else {
  window.ActivityComponent = ActivityComponent;
}
