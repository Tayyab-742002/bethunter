// Proxies Component JavaScript
class ProxiesComponent {
  constructor() {
    this.data = {
      proxies: [],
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
    this.data.proxies = [
      {
        id: "proxy-1",
        name: "Proxy Server 1",
        type: "HTTP",
        status: "active",
        address: "192.168.1.100:8080",
        responseTime: "245ms",
        lastTest: "14:30:15",
        successRate: "98.5%",
        bookies: "Bet365, William Hill",
        error: null,
      },
      {
        id: "proxy-2",
        name: "Proxy Server 2",
        type: "SOCKS5",
        status: "active",
        address: "10.0.0.50:1080",
        responseTime: "189ms",
        lastTest: "14:28:42",
        successRate: "99.2%",
        bookies: "Betfair, Unibet",
        error: null,
      },
      {
        id: "proxy-3",
        name: "Proxy Server 3",
        type: "HTTPS",
        status: "testing",
        address: "172.16.0.25:3128",
        responseTime: "Testing...",
        lastTest: "In Progress",
        successRate: "-",
        bookies: "Not assigned",
        error: null,
      },
      {
        id: "proxy-4",
        name: "Proxy Server 4",
        type: "SOCKS4",
        status: "failed",
        address: "203.0.113.10:1080",
        responseTime: "Timeout",
        lastTest: "14:25:18",
        successRate: "0%",
        bookies: "Not assigned",
        error: "Connection timeout",
      },
    ];
  }

  bindEvents() {
    // Add proxy button
    const addProxyBtn = document.getElementById("addProxyBtn");
    if (addProxyBtn) {
      addProxyBtn.addEventListener("click", () => this.addProxy());
    }

    // Test all button
    const testAllBtn = document.getElementById("testAllBtn");
    if (testAllBtn) {
      testAllBtn.addEventListener("click", () => this.testAllProxies());
    }

    // Import proxies button
    const importProxiesBtn = document.getElementById("importProxiesBtn");
    if (importProxiesBtn) {
      importProxiesBtn.addEventListener("click", () => this.importProxies());
    }

    // Status filter
    const proxyStatusFilter = document.getElementById("proxyStatusFilter");
    if (proxyStatusFilter) {
      proxyStatusFilter.addEventListener("change", (e) =>
        this.filterByStatus(e.target.value)
      );
    }

    // Type filter
    const proxyTypeFilter = document.getElementById("proxyTypeFilter");
    if (proxyTypeFilter) {
      proxyTypeFilter.addEventListener("change", (e) =>
        this.filterByType(e.target.value)
      );
    }

    // Action buttons
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("test-btn")) {
        this.testProxy(e.target);
      } else if (e.target.classList.contains("edit-btn")) {
        this.editProxy(e.target);
      } else if (e.target.classList.contains("delete-btn")) {
        this.deleteProxy(e.target);
      }
    });
  }

  updateDisplay() {
    this.renderProxies();
    this.updateSummary();
  }

  renderProxies() {
    const proxiesList = document.querySelector(
      ".proxies-component .proxies-list"
    );
    if (!proxiesList) return;

    proxiesList.innerHTML = "";

    this.data.proxies.forEach((proxy) => {
      const proxyElement = this.createProxyElement(proxy);
      proxiesList.appendChild(proxyElement);
    });
  }

  createProxyElement(proxy) {
    const proxyDiv = document.createElement("div");
    proxyDiv.className = `proxy-item ${proxy.status}`;
    proxyDiv.dataset.proxyId = proxy.id;

    const proxyHeader = document.createElement("div");
    proxyHeader.className = "proxy-header";
    proxyHeader.innerHTML = `
      <div class="proxy-info">
        <h4 class="proxy-name">${proxy.name}</h4>
        <span class="proxy-type">${proxy.type}</span>
      </div>
      <div class="proxy-status">
        <span class="status-badge ${proxy.status}">${proxy.status}</span>
      </div>
      <div class="proxy-actions">
        <button class="action-btn test-btn" title="Test">🧪</button>
        <button class="action-btn edit-btn" title="Edit">✏️</button>
        <button class="action-btn delete-btn" title="Delete">🗑️</button>
      </div>
    `;

    const proxyDetails = document.createElement("div");
    proxyDetails.className = "proxy-details";

    const detailRows = [
      { label: "Address:", value: proxy.address },
      { label: "Response Time:", value: proxy.responseTime },
      { label: "Last Test:", value: proxy.lastTest },
      { label: "Success Rate:", value: proxy.successRate },
      { label: "Bookies:", value: proxy.bookies },
    ];

    // Add error if present
    if (proxy.error) {
      detailRows.push({ label: "Error:", value: proxy.error });
    }

    proxyDetails.innerHTML = detailRows
      .map(
        (row) =>
          `<div class="detail-row">
        <span class="detail-label">${row.label}</span>
        <span class="detail-value">${row.value}</span>
      </div>`
      )
      .join("");

    proxyDiv.appendChild(proxyHeader);
    proxyDiv.appendChild(proxyDetails);

    return proxyDiv;
  }

  updateSummary() {
    const summaryCards = document.querySelectorAll(
      ".proxies-summary .summary-value"
    );
    if (summaryCards.length >= 4) {
      const total = this.data.proxies.length;
      const active = this.data.proxies.filter(
        (p) => p.status === "active"
      ).length;
      const testing = this.data.proxies.filter(
        (p) => p.status === "testing"
      ).length;
      const failed = this.data.proxies.filter(
        (p) => p.status === "failed"
      ).length;

      summaryCards[0].textContent = total;
      summaryCards[1].textContent = active;
      summaryCards[2].textContent = testing;
      summaryCards[3].textContent = failed;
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
    let filteredProxies = [...this.data.proxies];

    if (this.data.filters.status !== "all") {
      filteredProxies = filteredProxies.filter(
        (proxy) => proxy.status === this.data.filters.status
      );
    }

    if (this.data.filters.type !== "all") {
      filteredProxies = filteredProxies.filter(
        (proxy) =>
          proxy.type.toLowerCase() === this.data.filters.type.toLowerCase()
      );
    }

    this.renderProxiesWithData(filteredProxies);
  }

  renderProxiesWithData(proxies) {
    const proxiesList = document.querySelector(
      ".proxies-component .proxies-list"
    );
    if (!proxiesList) return;

    proxiesList.innerHTML = "";

    proxies.forEach((proxy) => {
      const proxyElement = this.createProxyElement(proxy);
      proxiesList.appendChild(proxyElement);
    });
  }

  addProxy() {
    this.showNotification(
      "Add proxy functionality will be implemented",
      "info"
    );
  }

  testAllProxies() {
    this.showNotification("Testing all proxies...", "info");

    // Simulate testing all proxies
    this.data.proxies.forEach((proxy) => {
      if (proxy.status !== "testing") {
        proxy.status = "testing";
        proxy.responseTime = "Testing...";
        proxy.lastTest = "In Progress";
      }
    });

    this.updateDisplay();

    // Simulate test completion after 3 seconds
    setTimeout(() => {
      this.data.proxies.forEach((proxy) => {
        if (proxy.status === "testing") {
          proxy.status = Math.random() > 0.3 ? "active" : "failed";
          proxy.responseTime =
            proxy.status === "active"
              ? `${Math.floor(Math.random() * 300) + 100}ms`
              : "Timeout";
          proxy.lastTest = new Date().toTimeString().split(" ")[0];
          proxy.successRate =
            proxy.status === "active"
              ? `${Math.floor(Math.random() * 20) + 80}%`
              : "0%";
        }
      });
      this.updateDisplay();
      this.showNotification("All proxies tested", "success");
    }, 3000);
  }

  importProxies() {
    this.showNotification(
      "Import proxies functionality will be implemented",
      "info"
    );
  }

  testProxy(button) {
    const proxyItem = button.closest(".proxy-item");
    const proxyId = proxyItem.dataset.proxyId;
    const proxy = this.data.proxies.find((p) => p.id === proxyId);

    if (proxy) {
      proxy.status = "testing";
      proxy.responseTime = "Testing...";
      proxy.lastTest = "In Progress";
      this.updateDisplay();

      // Simulate test completion after 2 seconds
      setTimeout(() => {
        proxy.status = Math.random() > 0.2 ? "active" : "failed";
        proxy.responseTime =
          proxy.status === "active"
            ? `${Math.floor(Math.random() * 300) + 100}ms`
            : "Timeout";
        proxy.lastTest = new Date().toTimeString().split(" ")[0];
        proxy.successRate =
          proxy.status === "active"
            ? `${Math.floor(Math.random() * 20) + 80}%`
            : "0%";
        this.updateDisplay();
        this.showNotification(
          `${proxy.name} test ${
            proxy.status === "active" ? "passed" : "failed"
          }`,
          proxy.status === "active" ? "success" : "error"
        );
      }, 2000);
    }
  }

  editProxy(button) {
    const proxyItem = button.closest(".proxy-item");
    const proxyName = proxyItem.querySelector(".proxy-name").textContent;
    this.showNotification(
      `Edit ${proxyName} functionality will be implemented`,
      "info"
    );
  }

  deleteProxy(button) {
    const proxyItem = button.closest(".proxy-item");
    const proxyName = proxyItem.querySelector(".proxy-name").textContent;

    if (confirm(`Are you sure you want to delete ${proxyName}?`)) {
      proxyItem.remove();
      this.showNotification(`${proxyName} deleted successfully`, "success");
    }
  }

  refreshData() {
    this.loadData();
    this.updateDisplay();
    this.showNotification("Proxies data refreshed", "info");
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
  module.exports = ProxiesComponent;
} else {
  window.ProxiesComponent = ProxiesComponent;
}
