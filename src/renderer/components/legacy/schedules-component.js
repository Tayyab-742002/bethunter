// Schedules Component JavaScript
class SchedulesComponent {
  constructor() {
    this.data = {
      schedules: [],
      filters: {
        status: "all",
        type: "all",
      },
    };
    this.init();
  }

  init() {
    this.loadData();
    this.bindEvents();
    this.updateDisplay();
  }

  loadData() {
    // Mock data - replace with API calls later
    this.data.schedules = [
      {
        id: "schedule-1",
        name: "Daily Arbitrage Scan",
        type: "Betting",
        status: "active",
        frequency: "Every 5 minutes",
        nextRun: "14:35:00",
        lastRun: "14:30:00",
        details: {
          bookies: "Bet365, William Hill, Betfair",
        },
      },
      {
        id: "schedule-2",
        name: "Balance Check",
        type: "Monitoring",
        status: "active",
        frequency: "Every 30 minutes",
        nextRun: "15:00:00",
        lastRun: "14:30:00",
        details: {
          threshold: "€50 minimum",
        },
      },
      {
        id: "schedule-3",
        name: "Weekly Report",
        type: "Reporting",
        status: "paused",
        frequency: "Every Monday at 09:00",
        nextRun: "Paused",
        lastRun: "2024-01-08 09:00",
        details: {
          recipients: "admin@betoven.com",
        },
      },
      {
        id: "schedule-4",
        name: "Database Backup",
        type: "Maintenance",
        status: "completed",
        frequency: "Daily at 02:00",
        nextRun: "Completed",
        lastRun: "2024-01-15 02:00",
        details: {
          storage: "Cloud Storage",
        },
      },
    ];
  }

  bindEvents() {
    // Add schedule button
    const addScheduleBtn = document.getElementById("addScheduleBtn");
    if (addScheduleBtn) {
      addScheduleBtn.addEventListener("click", () => this.addSchedule());
    }

    // Import button
    const importBtn = document.getElementById("importBtn");
    if (importBtn) {
      importBtn.addEventListener("click", () => this.importSchedules());
    }

    // Export button
    const exportBtn = document.getElementById("exportSchedulesBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportSchedules());
    }

    // Status filter
    const statusFilter = document.getElementById("statusFilter");
    if (statusFilter) {
      statusFilter.addEventListener("change", (e) =>
        this.filterByStatus(e.target.value)
      );
    }

    // Type filter
    const typeFilter = document.getElementById("typeFilter");
    if (typeFilter) {
      typeFilter.addEventListener("change", (e) =>
        this.filterByType(e.target.value)
      );
    }

    // Action buttons
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("edit-btn")) {
        this.editSchedule(e.target);
      } else if (e.target.classList.contains("pause-btn")) {
        this.pauseSchedule(e.target);
      } else if (e.target.classList.contains("resume-btn")) {
        this.resumeSchedule(e.target);
      } else if (e.target.classList.contains("delete-btn")) {
        this.deleteSchedule(e.target);
      } else if (e.target.classList.contains("duplicate-btn")) {
        this.duplicateSchedule(e.target);
      }
    });
  }

  updateDisplay() {
    this.renderSchedules();
    this.updateSummary();
  }

  renderSchedules() {
    const schedulesList = document.querySelector(
      ".schedules-component .schedules-list"
    );
    if (!schedulesList) return;

    schedulesList.innerHTML = "";

    this.data.schedules.forEach((schedule) => {
      const scheduleElement = this.createScheduleElement(schedule);
      schedulesList.appendChild(scheduleElement);
    });
  }

  createScheduleElement(schedule) {
    const scheduleDiv = document.createElement("div");
    scheduleDiv.className = `schedule-item ${schedule.status}`;
    scheduleDiv.dataset.scheduleId = schedule.id;

    const scheduleHeader = document.createElement("div");
    scheduleHeader.className = "schedule-header";
    scheduleHeader.innerHTML = `
      <div class="schedule-info">
        <h4 class="schedule-name">${schedule.name}</h4>
        <span class="schedule-type">${schedule.type}</span>
      </div>
      <div class="schedule-status">
        <span class="status-badge ${schedule.status}">${schedule.status}</span>
      </div>
      <div class="schedule-actions">
        <button class="action-btn edit-btn" title="Edit">✏️</button>
        ${
          schedule.status === "paused"
            ? '<button class="action-btn resume-btn" title="Resume">▶️</button>'
            : '<button class="action-btn pause-btn" title="Pause">⏸️</button>'
        }
        ${
          schedule.status === "completed"
            ? '<button class="action-btn duplicate-btn" title="Duplicate">📋</button>'
            : '<button class="action-btn delete-btn" title="Delete">🗑️</button>'
        }
      </div>
    `;

    const scheduleDetails = document.createElement("div");
    scheduleDetails.className = "schedule-details";

    const detailRows = [
      { label: "Frequency:", value: schedule.frequency },
      { label: "Next Run:", value: schedule.nextRun },
      { label: "Last Run:", value: schedule.lastRun },
    ];

    // Add type-specific details
    Object.keys(schedule.details).forEach((key) => {
      detailRows.push({
        label: this.formatDetailLabel(key) + ":",
        value: schedule.details[key],
      });
    });

    scheduleDetails.innerHTML = detailRows
      .map(
        (row) =>
          `<div class="detail-row">
        <span class="detail-label">${row.label}</span>
        <span class="detail-value">${row.value}</span>
      </div>`
      )
      .join("");

    scheduleDiv.appendChild(scheduleHeader);
    scheduleDiv.appendChild(scheduleDetails);

    return scheduleDiv;
  }

  formatDetailLabel(key) {
    const labels = {
      bookies: "Bookies",
      threshold: "Threshold",
      recipients: "Recipients",
      storage: "Storage",
    };
    return labels[key] || key;
  }

  updateSummary() {
    const summaryCards = document.querySelectorAll(
      ".schedules-summary .summary-value"
    );
    if (summaryCards.length >= 4) {
      const total = this.data.schedules.length;
      const active = this.data.schedules.filter(
        (s) => s.status === "active"
      ).length;
      const paused = this.data.schedules.filter(
        (s) => s.status === "paused"
      ).length;
      const completed = this.data.schedules.filter(
        (s) => s.status === "completed"
      ).length;

      summaryCards[0].textContent = total;
      summaryCards[1].textContent = active;
      summaryCards[2].textContent = paused;
      summaryCards[3].textContent = completed;
    }
  }

  filterByStatus(status) {
    this.data.filters.status = status;
    this.applyFilters();
  }

  filterByType(type) {
    this.data.filters.type = type;
    this.applyFilters();
  }

  applyFilters() {
    let filteredSchedules = [...this.data.schedules];

    if (this.data.filters.status !== "all") {
      filteredSchedules = filteredSchedules.filter(
        (schedule) => schedule.status === this.data.filters.status
      );
    }

    if (this.data.filters.type !== "all") {
      filteredSchedules = filteredSchedules.filter(
        (schedule) =>
          schedule.type.toLowerCase() === this.data.filters.type.toLowerCase()
      );
    }

    this.renderSchedulesWithData(filteredSchedules);
  }

  renderSchedulesWithData(schedules) {
    const schedulesList = document.querySelector(
      ".schedules-component .schedules-list"
    );
    if (!schedulesList) return;

    schedulesList.innerHTML = "";

    schedules.forEach((schedule) => {
      const scheduleElement = this.createScheduleElement(schedule);
      schedulesList.appendChild(scheduleElement);
    });
  }

  addSchedule() {
    this.showNotification(
      "Add schedule functionality will be implemented",
      "info"
    );
  }

  importSchedules() {
    this.showNotification(
      "Import schedules functionality will be implemented",
      "info"
    );
  }

  exportSchedules() {
    this.showNotification(
      "Export schedules functionality will be implemented",
      "info"
    );
  }

  editSchedule(button) {
    const scheduleItem = button.closest(".schedule-item");
    const scheduleName =
      scheduleItem.querySelector(".schedule-name").textContent;
    this.showNotification(
      `Edit ${scheduleName} functionality will be implemented`,
      "info"
    );
  }

  pauseSchedule(button) {
    const scheduleItem = button.closest(".schedule-item");
    const scheduleId = scheduleItem.dataset.scheduleId;
    const schedule = this.data.schedules.find((s) => s.id === scheduleId);

    if (schedule) {
      schedule.status = "paused";
      schedule.nextRun = "Paused";
      this.updateDisplay();
      this.showNotification(`${schedule.name} paused`, "info");
    }
  }

  resumeSchedule(button) {
    const scheduleItem = button.closest(".schedule-item");
    const scheduleId = scheduleItem.dataset.scheduleId;
    const schedule = this.data.schedules.find((s) => s.id === scheduleId);

    if (schedule) {
      schedule.status = "active";
      schedule.nextRun = this.calculateNextRun(schedule);
      this.updateDisplay();
      this.showNotification(`${schedule.name} resumed`, "success");
    }
  }

  deleteSchedule(button) {
    const scheduleItem = button.closest(".schedule-item");
    const scheduleName =
      scheduleItem.querySelector(".schedule-name").textContent;

    if (confirm(`Are you sure you want to delete ${scheduleName}?`)) {
      scheduleItem.remove();
      this.showNotification(`${scheduleName} deleted successfully`, "success");
    }
  }

  duplicateSchedule(button) {
    const scheduleItem = button.closest(".schedule-item");
    const scheduleName =
      scheduleItem.querySelector(".schedule-name").textContent;
    this.showNotification(
      `Duplicate ${scheduleName} functionality will be implemented`,
      "info"
    );
  }

  calculateNextRun(schedule) {
    // Simple calculation - in real app, would calculate based on frequency
    const now = new Date();
    const nextRun = new Date(now.getTime() + 5 * 60000); // 5 minutes from now
    return nextRun.toTimeString().split(" ")[0];
  }

  refreshData() {
    this.loadData();
    this.updateDisplay();
    this.showNotification("Schedules data refreshed", "info");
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
  module.exports = SchedulesComponent;
} else {
  window.SchedulesComponent = SchedulesComponent;
}
