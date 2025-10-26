// Stats Component JavaScript
class StatsComponent {
  constructor() {
    this.data = {
      bookies: [],
      notifications: [],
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
    this.data.bookies = [
      {
        name: "Bet365",
        state: "active",
        balance: "€1,250.50",
        benefits: "€45.20",
        surebets: 12,
        singlebets: 8,
        valuebets: 3,
      },
      {
        name: "William Hill",
        state: "active",
        balance: "€890.75",
        benefits: "€32.10",
        surebets: 7,
        singlebets: 5,
        valuebets: 2,
      },
      {
        name: "Paddy Power",
        state: "inactive",
        balance: "€0.00",
        benefits: "€0.00",
        surebets: 0,
        singlebets: 0,
        valuebets: 0,
      },
      {
        name: "Betfair",
        state: "active",
        balance: "€2,100.25",
        benefits: "€78.90",
        surebets: 15,
        singlebets: 12,
        valuebets: 5,
      },
      {
        name: "Unibet",
        state: "warning",
        balance: "€150.00",
        benefits: "€5.50",
        surebets: 2,
        singlebets: 1,
        valuebets: 0,
      },
    ];

    this.data.notifications = [
      {
        bookie: "Bet365",
        avgAttemptDelay: "2.3s",
        avgBetDelay: "1.8s",
        notLogged: 0,
        noMoney: 0,
        stakeLimitConfig: "€500",
        stakeLimitBookie: "€1,000",
        accountProblem: 0,
        lastFailedAttempt: "-",
      },
      {
        bookie: "William Hill",
        avgAttemptDelay: "3.1s",
        avgBetDelay: "2.2s",
        notLogged: 0,
        noMoney: 1,
        stakeLimitConfig: "€300",
        stakeLimitBookie: "€750",
        accountProblem: 0,
        lastFailedAttempt: "2h ago",
      },
      {
        bookie: "Betfair",
        avgAttemptDelay: "1.9s",
        avgBetDelay: "1.5s",
        notLogged: 0,
        noMoney: 0,
        stakeLimitConfig: "€1,000",
        stakeLimitBookie: "€2,500",
        accountProblem: 0,
        lastFailedAttempt: "-",
      },
      {
        bookie: "Unibet",
        avgAttemptDelay: "4.2s",
        avgBetDelay: "3.1s",
        notLogged: 2,
        noMoney: 0,
        stakeLimitConfig: "€200",
        stakeLimitBookie: "€500",
        accountProblem: 1,
        lastFailedAttempt: "30m ago",
      },
    ];
  }

  bindEvents() {
    const resetBtn = document.querySelector(".reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => this.resetNotifications());
    }
  }

  updateDisplay() {
    this.updateBookiesTable();
    this.updateNotificationsTable();
  }

  updateBookiesTable() {
    const tableBody = document.querySelector(".stats-component .table-body");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    this.data.bookies.forEach((bookie) => {
      const row = document.createElement("div");
      row.className = "table-row";
      row.innerHTML = `
        <div class="table-cell">${bookie.name}</div>
        <div class="table-cell">
          <span class="status-badge ${bookie.state}">${bookie.state}</span>
        </div>
        <div class="table-cell">${bookie.balance}</div>
        <div class="table-cell">${bookie.benefits}</div>
        <div class="table-cell">${bookie.surebets}</div>
        <div class="table-cell">${bookie.singlebets}</div>
        <div class="table-cell">${bookie.valuebets}</div>
      `;
      tableBody.appendChild(row);
    });
  }

  updateNotificationsTable() {
    const notificationsTableBody = document.querySelector(
      ".stats-component .table-section:nth-child(2) .table-body"
    );
    if (!notificationsTableBody) return;

    notificationsTableBody.innerHTML = "";

    this.data.notifications.forEach((notification) => {
      const row = document.createElement("div");
      row.className = "table-row";
      row.innerHTML = `
        <div class="table-cell">${notification.bookie}</div>
        <div class="table-cell">${notification.avgAttemptDelay}</div>
        <div class="table-cell">${notification.avgBetDelay}</div>
        <div class="table-cell">${notification.notLogged}</div>
        <div class="table-cell">${notification.noMoney}</div>
        <div class="table-cell">${notification.stakeLimitConfig}</div>
        <div class="table-cell">${notification.stakeLimitBookie}</div>
        <div class="table-cell">${notification.accountProblem}</div>
        <div class="table-cell">${notification.lastFailedAttempt}</div>
      `;
      notificationsTableBody.appendChild(row);
    });
  }

  resetNotifications() {
    if (confirm("Are you sure you want to reset all notifications?")) {
      this.data.notifications.forEach((notification) => {
        notification.notLogged = 0;
        notification.noMoney = 0;
        notification.accountProblem = 0;
        notification.lastFailedAttempt = "-";
      });
      this.updateNotificationsTable();
      this.showNotification("Notifications reset successfully", "success");
    }
  }

  refreshData() {
    // This will be replaced with actual API calls
    this.loadData();
    this.updateDisplay();
    this.showNotification("Stats data refreshed", "info");
  }

  showNotification(message, type) {
    // Use the global notification system
    if (typeof showNotification === "function") {
      showNotification(message, type);
    } else {
      console.log(`${type.toUpperCase()}: ${message}`);
    }
  }
}

// Export for use in dashboard
if (typeof module !== "undefined" && module.exports) {
  module.exports = StatsComponent;
} else {
  window.StatsComponent = StatsComponent;
}
