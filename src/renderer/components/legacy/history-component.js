// History Component JavaScript
class HistoryComponent {
  constructor() {
    this.data = {
      bets: [],
      filters: {
        dateRange: "all",
        bookie: "all",
        result: "all",
      },
      summary: {
        totalBets: 0,
        winRate: 0,
        totalProfit: 0,
        roi: 0,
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
    this.data.bets = [
      {
        date: "2024-01-15",
        bookie: "Bet365",
        event: "Arsenal vs Chelsea",
        betType: "Over 2.5",
        stake: "€100",
        odds: "1.85",
        result: "win",
        profit: "+€85",
      },
      {
        date: "2024-01-14",
        bookie: "William Hill",
        event: "Liverpool vs Man City",
        betType: "Both Teams Score",
        stake: "€50",
        odds: "1.75",
        result: "loss",
        profit: "-€50",
      },
      {
        date: "2024-01-13",
        bookie: "Betfair",
        event: "Tottenham vs Brighton",
        betType: "Asian Handicap",
        stake: "€75",
        odds: "1.90",
        result: "win",
        profit: "+€67.50",
      },
    ];

    this.data.summary = {
      totalBets: 247,
      winRate: "68.4%",
      totalProfit: "+€2,450",
      roi: "+12.3%",
    };
  }

  bindEvents() {
    // Date filter
    const dateFilterBtn = document.getElementById("dateFilterBtn");
    if (dateFilterBtn) {
      dateFilterBtn.addEventListener("click", () => this.showDateFilter());
    }

    // Export button
    const exportBtn = document.getElementById("exportBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportData());
    }

    // Refresh button
    const refreshBtn = document.getElementById("refreshBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => this.refreshData());
    }

    // Search input
    const searchInput = document.querySelector(
      ".history-component .search-input"
    );
    if (searchInput) {
      searchInput.addEventListener("input", (e) =>
        this.filterData(e.target.value)
      );
    }
  }

  updateDisplay() {
    this.updateHistoryTable();
    this.updateSummary();
  }

  updateHistoryTable() {
    const tableBody = document.querySelector(".history-component .table-body");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    this.data.bets.forEach((bet) => {
      const row = document.createElement("div");
      row.className = "table-row";
      row.innerHTML = `
        <div class="table-cell">${bet.date}</div>
        <div class="table-cell">${bet.bookie}</div>
        <div class="table-cell">${bet.event}</div>
        <div class="table-cell">${bet.betType}</div>
        <div class="table-cell">${bet.stake}</div>
        <div class="table-cell">${bet.odds}</div>
        <div class="table-cell">
          <span class="result-badge ${bet.result}">${bet.result}</span>
        </div>
        <div class="table-cell">
          <span class="profit ${
            bet.result === "win" ? "positive" : "negative"
          }">${bet.profit}</span>
        </div>
      `;
      tableBody.appendChild(row);
    });
  }

  updateSummary() {
    const summaryCards = document.querySelectorAll(
      ".history-summary .summary-card .summary-value"
    );
    if (summaryCards.length >= 4) {
      summaryCards[0].textContent = this.data.summary.totalBets;
      summaryCards[1].textContent = this.data.summary.winRate;
      summaryCards[2].textContent = this.data.summary.totalProfit;
      summaryCards[3].textContent = this.data.summary.roi;
    }
  }

  filterData(searchTerm) {
    const filteredBets = this.data.bets.filter(
      (bet) =>
        bet.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bet.bookie.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bet.betType.toLowerCase().includes(searchTerm.toLowerCase())
    );

    this.updateTableWithData(filteredBets);
  }

  updateTableWithData(bets) {
    const tableBody = document.querySelector(".history-component .table-body");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    bets.forEach((bet) => {
      const row = document.createElement("div");
      row.className = "table-row";
      row.innerHTML = `
        <div class="table-cell">${bet.date}</div>
        <div class="table-cell">${bet.bookie}</div>
        <div class="table-cell">${bet.event}</div>
        <div class="table-cell">${bet.betType}</div>
        <div class="table-cell">${bet.stake}</div>
        <div class="table-cell">${bet.odds}</div>
        <div class="table-cell">
          <span class="result-badge ${bet.result}">${bet.result}</span>
        </div>
        <div class="table-cell">
          <span class="profit ${
            bet.result === "win" ? "positive" : "negative"
          }">${bet.profit}</span>
        </div>
      `;
      tableBody.appendChild(row);
    });
  }

  showDateFilter() {
    this.showNotification(
      "Date filter functionality will be implemented",
      "info"
    );
  }

  exportData() {
    this.showNotification("Export functionality will be implemented", "info");
  }

  refreshData() {
    this.loadData();
    this.updateDisplay();
    this.showNotification("History data refreshed", "info");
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
  module.exports = HistoryComponent;
} else {
  window.HistoryComponent = HistoryComponent;
}
