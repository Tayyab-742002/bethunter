// Bookies Component JavaScript
class BookiesComponent {
  constructor() {
    console.log("BookiesComponent constructor called");
    this.data = {
      bookmakers: [],
      searchTerm: "",
      expandedBookmakers: new Set(),
      expandedSports: new Set(),
    };
    this.init();
  }

  init() {
    console.log("BookiesComponent init() called");
    this.loadData();
    this.bindEvents();
    this.updateDisplay();
    console.log("BookiesComponent initialization complete");
  }

  loadData() {
    // Mock data - replace with API calls later
    this.data.bookmakers = [
      {
        id: "1xbetit",
        name: "1XBETIT",
        status: { c: true, s: true, p: true },
        enabled: true,
        expanded: true,
        sports: [
          {
            id: "futsal",
            name: "Futsal",
            enabled: true,
            expanded: true,
            categories: [
              "Over Under Team 1",
              "Over Under Team 2",
              "To Score",
              "European Handicap",
              "1-X-2",
              "Total Over Under",
              "Even Odd Team 1",
              "Over Under Corners",
              "Double Chance",
              "Even Odd Team 2",
              "Over Under Corners Team 1",
              "Asian Handicap",
              "Over Under Corners Team 2",
              "Even Odd",
            ],
          },
          {
            id: "tennis",
            name: "Tennis",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "basketball",
            name: "Basketball",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "football",
            name: "Football",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "badminton",
            name: "Badminton",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "rugby-union",
            name: "Rugby union",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "beachvolley",
            name: "Beachvolley",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "hockey",
            name: "Hockey",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "rugby-league",
            name: "Rugby league",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "americanfootball",
            name: "Americanfootball",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "handball",
            name: "Handball",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "baseball",
            name: "Baseball",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "pingpong",
            name: "Pingpong",
            enabled: true,
            expanded: false,
            categories: [],
          },
          {
            id: "volleyball",
            name: "Volleyball",
            enabled: true,
            expanded: false,
            categories: [],
          },
        ],
      },
      {
        id: "888sportit",
        name: "888SPORTIT",
        status: { c: true, s: true, p: true },
        enabled: true,
        expanded: false,
        sports: [],
      },
      {
        id: "admiralbetit",
        name: "ADMIRALBETIT",
        status: { c: true, s: true, p: true },
        enabled: true,
        expanded: false,
        sports: [],
      },
      {
        id: "amazingbet",
        name: "AMAZINGBET",
        status: { c: true, s: true, p: true },
        enabled: false,
        expanded: false,
        sports: [],
      },
      {
        id: "begamestar",
        name: "BEGAMESTAR",
        status: { c: true, s: true, p: true },
        enabled: false,
        expanded: false,
        sports: [],
      },
      {
        id: "betaland",
        name: "BETALAND",
        status: { c: true, s: true, p: true },
        enabled: false,
        expanded: false,
        sports: [],
      },
    ];
  }

  bindEvents() {
    console.log("Binding events for bookies component");

    // Search functionality
    const searchInput = document.getElementById("bookieSearchInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    const toggleBtn = document.getElementById("toggleViewBtn");
    const helpBtn = document.getElementById("helpBtn");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.data.searchTerm = e.target.value.toLowerCase();
        this.updateClearButtonVisibility();
        this.filterBookmakers();
      });

      searchInput.addEventListener("focus", () => {
        this.updateClearButtonVisibility();
      });

      searchInput.addEventListener("blur", () => {
        // Keep clear button visible if there's text
        setTimeout(() => {
          this.updateClearButtonVisibility();
        }, 150);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        this.clearSearch();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        this.toggleView();
      });
    }

    if (helpBtn) {
      helpBtn.addEventListener("click", () => {
        this.showHelp();
      });
    }

    // Use event delegation for dynamically loaded content
    const bookiesComponent = document.querySelector(".bookies-component");
    if (bookiesComponent) {
      // Bookmaker dropdowns and row clicks
      bookiesComponent.addEventListener("click", (e) => {
        // Handle dropdown button clicks
        if (e.target.closest(".bookmaker-item .dropdown-btn")) {
          e.stopPropagation();
          console.log("Bookmaker dropdown clicked");
          this.toggleBookmaker(e.target.closest(".dropdown-btn"));
          return;
        }

        // Handle bookmaker row clicks
        if (e.target.closest(".bookmaker-row")) {
          const row = e.target.closest(".bookmaker-row");
          // Don't trigger if clicking on buttons or checkboxes
          if (
            e.target.closest(".status-btn") ||
            e.target.closest(".checkbox-container") ||
            e.target.closest(".action-icon")
          ) {
            return;
          }
          const dropdownBtn = row.querySelector(".dropdown-btn");
          if (dropdownBtn) {
            console.log("Bookmaker row clicked");
            this.toggleBookmaker(dropdownBtn);
          }
          return;
        }

        // Handle sport dropdown button clicks
        if (e.target.closest(".sport-item .dropdown-btn")) {
          e.stopPropagation();
          console.log("Sport dropdown clicked");
          this.toggleSport(e.target.closest(".dropdown-btn"));
          return;
        }

        // Handle sport row clicks
        if (e.target.closest(".sport-row")) {
          const row = e.target.closest(".sport-row");
          // Don't trigger if clicking on buttons or checkboxes
          if (
            e.target.closest(".checkbox-container") ||
            e.target.closest(".action-icon")
          ) {
            return;
          }
          const dropdownBtn = row.querySelector(".dropdown-btn");
          if (dropdownBtn) {
            console.log("Sport row clicked");
            this.toggleSport(dropdownBtn);
          }
          return;
        }

        // Handle checkbox changes
        if (e.target.closest(".checkbox-container input")) {
          this.handleCheckboxChange(e.target);
          return;
        }

        // Handle action icon clicks
        if (e.target.closest(".action-icon")) {
          this.handleActionIcon(e.target.closest(".action-icon"));
          return;
        }

        // Handle status button clicks
        if (e.target.closest(".status-btn")) {
          this.handleStatusButton(e.target.closest(".status-btn"));
          return;
        }
      });
    }
  }

  updateDisplay() {
    this.renderBookmakers();
  }

  renderBookmakers() {
    const bookmakersList = document.querySelector(
      ".bookies-component .bookmakers-list"
    );
    if (!bookmakersList) return;

    bookmakersList.innerHTML = "";

    this.data.bookmakers.forEach((bookmaker) => {
      const bookmakerElement = this.createBookmakerElement(bookmaker);
      bookmakersList.appendChild(bookmakerElement);
    });
  }

  createBookmakerElement(bookmaker) {
    const bookmakerDiv = document.createElement("div");
    bookmakerDiv.className = `bookmaker-item ${
      bookmaker.expanded ? "expanded" : ""
    }`;
    bookmakerDiv.dataset.bookmakerId = bookmaker.id;

    const bookmakerRow = document.createElement("div");
    bookmakerRow.className = "bookmaker-row";
    bookmakerRow.innerHTML = `
      <button class="dropdown-btn ${bookmaker.expanded ? "expanded" : ""}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="${
            bookmaker.expanded ? "M6 9L12 15L18 9" : "M9 18L15 12L9 6"
          }" 
                stroke="${bookmaker.expanded ? "#1e90ff" : "#666"}" 
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <span class="bookmaker-name">${bookmaker.name}</span>
      <div class="status-buttons">
        <button class="status-btn c-btn ${
          bookmaker.status.c ? "active" : ""
        }">C</button>
        <button class="status-btn s-btn ${
          bookmaker.status.s ? "active" : ""
        }">S</button>
        <button class="status-btn p-btn ${
          bookmaker.status.p ? "active" : ""
        }">P</button>
      </div>
      <label class="checkbox-container">
        <input type="checkbox" ${bookmaker.enabled ? "checked" : ""} />
        <span class="checkmark"></span>
      </label>
      <button class="action-icon" title="Settings">⚙️</button>
      <button class="action-icon" title="Profile">👤</button>
    `;

    bookmakerDiv.appendChild(bookmakerRow);

    // Add sports list if bookmaker is expanded
    if (bookmaker.expanded && bookmaker.sports.length > 0) {
      const sportsList = document.createElement("div");
      sportsList.className = "sports-list";
      sportsList.style.display = "block";

      bookmaker.sports.forEach((sport) => {
        const sportElement = this.createSportElement(sport);
        sportsList.appendChild(sportElement);
      });

      bookmakerDiv.appendChild(sportsList);
    }

    return bookmakerDiv;
  }

  createSportElement(sport) {
    const sportDiv = document.createElement("div");
    sportDiv.className = `sport-item ${sport.expanded ? "expanded" : ""}`;
    sportDiv.dataset.sportId = sport.id;

    const sportRow = document.createElement("div");
    sportRow.className = "sport-row";
    sportRow.innerHTML = `
      <button class="dropdown-btn ${sport.expanded ? "expanded" : ""}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="${sport.expanded ? "M6 9L12 15L18 9" : "M9 18L15 12L9 6"}" 
                stroke="${sport.expanded ? "#1e90ff" : "#666"}" 
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <span class="sport-name">${sport.name}</span>
      <label class="checkbox-container">
        <input type="checkbox" ${sport.enabled ? "checked" : ""} />
        <span class="checkmark"></span>
      </label>
      <button class="action-icon trash-icon" title="Delete">🗑️</button>
    `;

    sportDiv.appendChild(sportRow);

    // Add betting categories if sport is expanded
    if (sport.expanded && sport.categories.length > 0) {
      const categoriesDiv = document.createElement("div");
      categoriesDiv.className = "betting-categories";
      categoriesDiv.style.display = "block";

      const categoriesGrid = document.createElement("div");
      categoriesGrid.className = "categories-grid";

      sport.categories.forEach((category) => {
        const categoryElement = document.createElement("label");
        categoryElement.className = "category-item";
        categoryElement.innerHTML = `
          <input type="checkbox" checked />
          <span class="checkmark"></span>
          <span class="category-label">${category}</span>
        `;
        categoriesGrid.appendChild(categoryElement);
      });

      categoriesDiv.appendChild(categoriesGrid);
      sportDiv.appendChild(categoriesDiv);
    }

    return sportDiv;
  }

  handleSearch(searchTerm) {
    this.data.searchTerm = searchTerm.toLowerCase();
    this.filterBookmakers();
  }

  updateClearButtonVisibility() {
    const searchInput = document.getElementById("bookieSearchInput");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput && clearBtn) {
      if (searchInput.value.length > 0) {
        clearBtn.classList.add("show");
      } else {
        clearBtn.classList.remove("show");
      }
    }
  }

  clearSearch() {
    const searchInput = document.getElementById("bookieSearchInput");
    if (searchInput) {
      searchInput.value = "";
      this.data.searchTerm = "";
      this.updateClearButtonVisibility();
      this.filterBookmakers();
      searchInput.focus();
    }
  }

  toggleView() {
    // Placeholder for toggle view functionality
    console.log("Toggle view clicked");
    this.showNotification(
      "Toggle view functionality will be implemented",
      "info"
    );
  }

  showHelp() {
    // Placeholder for help functionality
    console.log("Help clicked");
    this.showNotification("Help documentation will be available soon", "info");
  }

  filterBookmakers() {
    const bookmakerItems = document.querySelectorAll(
      ".bookies-component .bookmaker-item"
    );

    bookmakerItems.forEach((item) => {
      const bookmakerName = item
        .querySelector(".bookmaker-name")
        .textContent.toLowerCase();
      if (bookmakerName.includes(this.data.searchTerm)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  }

  handleControlIcon(icon) {
    const title = icon.getAttribute("title");
    switch (title) {
      case "Clear":
        this.clearSearch();
        break;
      case "Maximize":
        this.showNotification(
          "Maximize functionality will be implemented",
          "info"
        );
        break;
      case "Help":
        this.showNotification(
          "Help documentation will be available soon",
          "info"
        );
        break;
    }
  }

  clearSearch() {
    const searchInput = document.querySelector(
      ".bookies-component .search-input"
    );
    if (searchInput) {
      searchInput.value = "";
      this.data.searchTerm = "";
      this.filterBookmakers();
    }
  }

  toggleBookmaker(button) {
    console.log("toggleBookmaker called with button:", button);
    const bookmakerItem = button.closest(".bookmaker-item");
    console.log("Found bookmaker item:", bookmakerItem);

    if (bookmakerItem) {
      const isExpanded = bookmakerItem.classList.contains("expanded");
      console.log("Is expanded:", isExpanded);

      if (isExpanded) {
        bookmakerItem.classList.remove("expanded");
        button.classList.remove("expanded");
        console.log("Collapsing bookmaker");
      } else {
        bookmakerItem.classList.add("expanded");
        button.classList.add("expanded");
        console.log("Expanding bookmaker");
      }

      // Update the SVG arrow direction
      const svgPath = button.querySelector("svg path");
      if (svgPath) {
        if (isExpanded) {
          svgPath.setAttribute("d", "M9 18L15 12L9 6");
          console.log("Setting arrow to right");
        } else {
          svgPath.setAttribute("d", "M6 9L12 15L18 9");
          console.log("Setting arrow to down");
        }
      }
    } else {
      console.error("Could not find bookmaker item");
    }
  }

  toggleSport(button) {
    const sportItem = button.closest(".sport-item");

    if (sportItem) {
      const isExpanded = sportItem.classList.contains("expanded");

      if (isExpanded) {
        sportItem.classList.remove("expanded");
        button.classList.remove("expanded");
      } else {
        sportItem.classList.add("expanded");
        button.classList.add("expanded");
      }

      // Update the SVG arrow direction
      const svgPath = button.querySelector("svg path");
      if (svgPath) {
        if (isExpanded) {
          svgPath.setAttribute("d", "M9 18L15 12L9 6");
        } else {
          svgPath.setAttribute("d", "M6 9L12 15L18 9");
        }
      }
    }
  }

  handleCheckboxChange(checkbox) {
    const container = checkbox.closest(".checkbox-container");
    const bookmakerItem = container.closest(".bookmaker-item");
    const sportItem = container.closest(".sport-item");

    if (bookmakerItem && !sportItem) {
      // Bookmaker checkbox
      const bookmakerId = bookmakerItem.dataset.bookmakerId;
      const bookmaker = this.data.bookmakers.find((b) => b.id === bookmakerId);
      if (bookmaker) {
        bookmaker.enabled = checkbox.checked;
        this.updateBookmakerStatus(bookmaker);
      }
    } else if (sportItem) {
      // Sport checkbox
      const sportId = sportItem.dataset.sportId;
      const bookmakerId =
        sportItem.closest(".bookmaker-item").dataset.bookmakerId;
      const bookmaker = this.data.bookmakers.find((b) => b.id === bookmakerId);

      if (bookmaker) {
        const sport = bookmaker.sports.find((s) => s.id === sportId);
        if (sport) {
          sport.enabled = checkbox.checked;
          this.updateSportCategories(sport, checkbox.checked);
        }
      }
    }
  }

  updateBookmakerStatus(bookmaker) {
    this.showNotification(
      `${bookmaker.name} ${bookmaker.enabled ? "enabled" : "disabled"}`,
      "info"
    );
  }

  updateSportCategories(sport, enabled) {
    // Update all category checkboxes for this sport
    const sportElement = document.querySelector(
      `[data-sport-id="${sport.id}"]`
    );
    if (sportElement) {
      const categoryCheckboxes = sportElement.querySelectorAll(
        ".category-item input"
      );
      categoryCheckboxes.forEach((checkbox) => {
        checkbox.checked = enabled;
      });
    }
  }

  handleActionIcon(icon) {
    const title = icon.getAttribute("title");
    switch (title) {
      case "Settings":
        this.showNotification("Settings panel will be implemented", "info");
        break;
      case "Profile":
        this.showNotification("Profile management will be implemented", "info");
        break;
      case "Delete":
        this.deleteSport(icon);
        break;
    }
  }

  deleteSport(icon) {
    const sportItem = icon.closest(".sport-item");
    const sportName = sportItem.querySelector(".sport-name").textContent;

    if (confirm(`Are you sure you want to delete ${sportName}?`)) {
      sportItem.remove();
      this.showNotification(`${sportName} deleted successfully`, "success");
    }
  }

  handleStatusButton(button) {
    const buttonText = button.textContent;
    const bookmakerItem = button.closest(".bookmaker-item");
    const bookmakerId = bookmakerItem.dataset.bookmakerId;
    const bookmaker = this.data.bookmakers.find((b) => b.id === bookmakerId);

    if (bookmaker) {
      const statusKey = buttonText.toLowerCase();
      bookmaker.status[statusKey] = !bookmaker.status[statusKey];
      button.classList.toggle("active", bookmaker.status[statusKey]);
      this.showNotification(
        `${bookmaker.name} ${statusKey.toUpperCase()} status toggled`,
        "info"
      );
    }
  }

  refreshData() {
    this.loadData();
    this.updateDisplay();
    this.showNotification("Bookies data refreshed", "info");
  }

  showNotification(message, type) {
    if (typeof showNotification === "function") {
      showNotification(message, type);
    } else {
      console.log(`${type.toUpperCase()}: ${message}`);
    }
  }

  // Test function to manually test dropdown
  testDropdown() {
    console.log("Testing dropdown functionality...");
    const bookmakerItem = document.querySelector(".bookmaker-item");
    const dropdownBtn = bookmakerItem?.querySelector(".dropdown-btn");

    if (bookmakerItem && dropdownBtn) {
      console.log("Found bookmaker item and dropdown button");
      this.toggleBookmaker(dropdownBtn);
    } else {
      console.error("Could not find bookmaker item or dropdown button");
      console.log("Bookmaker item:", bookmakerItem);
      console.log("Dropdown button:", dropdownBtn);
    }
  }
}

// Export for use in dashboard
if (typeof module !== "undefined" && module.exports) {
  module.exports = BookiesComponent;
} else {
  window.BookiesComponent = BookiesComponent;

  // Expose test function globally for debugging
  window.testBookiesDropdown = function () {
    const bookiesComponent = document.querySelector(".bookies-component");
    if (bookiesComponent) {
      const bookmakerItem = bookiesComponent.querySelector(".bookmaker-item");
      const dropdownBtn = bookmakerItem?.querySelector(".dropdown-btn");

      if (bookmakerItem && dropdownBtn) {
        console.log("Testing dropdown functionality...");
        const isExpanded = bookmakerItem.classList.contains("expanded");
        console.log("Is expanded:", isExpanded);

        if (isExpanded) {
          bookmakerItem.classList.remove("expanded");
          dropdownBtn.classList.remove("expanded");
          console.log("Collapsing bookmaker");
        } else {
          bookmakerItem.classList.add("expanded");
          dropdownBtn.classList.add("expanded");
          console.log("Expanding bookmaker");
        }

        // Update the SVG arrow direction
        const svgPath = dropdownBtn.querySelector("svg path");
        if (svgPath) {
          if (isExpanded) {
            svgPath.setAttribute("d", "M9 18L15 12L9 6");
            console.log("Setting arrow to right");
          } else {
            svgPath.setAttribute("d", "M6 9L12 15L18 9");
            console.log("Setting arrow to down");
          }
        }
      } else {
        console.error("Could not find bookmaker item or dropdown button");
      }
    } else {
      console.error("Could not find bookies component");
    }
  };
}
