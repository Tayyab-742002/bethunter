// Bookies Component
class BookiesComponent extends BaseComponent {
  constructor(containerId) {
    super(containerId);
    this.data = {
      bookmakers: [],
      searchTerm: "",
      expandedBookmakers: new Set(),
      expandedSports: new Set(),
    };
  }

  async loadTemplate() {
    if (this.container) {
      this.container.innerHTML = this.template;
    }
  }

  bindEvents() {
    if (!this.container) return;

    // Use event delegation for all interactions
    this.container.addEventListener("click", (e) => {
      this.handleClick(e);
    });

    this.container.addEventListener("input", (e) => {
      this.handleInput(e);
    });
  }

  handleClick(e) {
    // Search functionality
    if (e.target.id === "clearSearchBtn") {
      this.clearSearch();
      return;
    }

    if (e.target.id === "toggleViewBtn") {
      this.toggleView();
      return;
    }

    if (e.target.id === "helpBtn") {
      this.showHelp();
      return;
    }

    // Bookmaker dropdown
    if (e.target.closest(".bookmaker-item .dropdown-btn")) {
      e.stopPropagation();
      this.toggleBookmaker(e.target.closest(".dropdown-btn"));
      return;
    }

    // Bookmaker row click
    if (e.target.closest(".bookmaker-row")) {
      const row = e.target.closest(".bookmaker-row");
      if (
        !e.target.closest(".status-btn") &&
        !e.target.closest(".checkbox-container") &&
        !e.target.closest(".action-icon")
      ) {
        const dropdownBtn = row.querySelector(".dropdown-btn");
        if (dropdownBtn) {
          this.toggleBookmaker(dropdownBtn);
        }
      }
      return;
    }

    // Sport dropdown
    if (e.target.closest(".sport-item .dropdown-btn")) {
      e.stopPropagation();
      this.toggleSport(e.target.closest(".dropdown-btn"));
      return;
    }

    // Sport row click
    if (e.target.closest(".sport-row")) {
      const row = e.target.closest(".sport-row");
      if (
        !e.target.closest(".checkbox-container") &&
        !e.target.closest(".action-icon")
      ) {
        const dropdownBtn = row.querySelector(".dropdown-btn");
        if (dropdownBtn) {
          this.toggleSport(dropdownBtn);
        }
      }
      return;
    }

    // Checkbox changes
    if (e.target.closest(".checkbox-container input")) {
      this.handleCheckboxChange(e.target);
      return;
    }

    // Action icons
    if (e.target.closest(".action-icon")) {
      this.handleActionIcon(e.target.closest(".action-icon"));
      return;
    }

    // Status buttons
    if (e.target.closest(".status-btn")) {
      this.handleStatusButton(e.target.closest(".status-btn"));
      return;
    }
  }

  handleInput(e) {
    if (e.target.id === "bookieSearchInput") {
      this.data.searchTerm = e.target.value.toLowerCase();
      this.updateClearButtonVisibility();
      this.filterBookmakers();
    }
  }

  toggleBookmaker(button) {
    const bookmakerItem = button.closest(".bookmaker-item");

    if (bookmakerItem) {
      const isExpanded = bookmakerItem.classList.contains("expanded");

      if (isExpanded) {
        bookmakerItem.classList.remove("expanded");
        button.classList.remove("expanded");
      } else {
        bookmakerItem.classList.add("expanded");
        button.classList.add("expanded");
      }

      // Update arrow direction
      const svgPath = button.querySelector("svg path");
      if (svgPath) {
        svgPath.setAttribute(
          "d",
          isExpanded ? "M9 18L15 12L9 6" : "M6 9L12 15L18 9"
        );
      }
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

      // Update arrow direction
      const svgPath = button.querySelector("svg path");
      if (svgPath) {
        svgPath.setAttribute(
          "d",
          isExpanded ? "M9 18L15 12L9 6" : "M6 9L12 15L18 9"
        );
      }
    }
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

  filterBookmakers() {
    const bookmakerItems = this.container.querySelectorAll(".bookmaker-item");

    bookmakerItems.forEach((item) => {
      const bookmakerName =
        item.querySelector(".bookmaker-name")?.textContent.toLowerCase() || "";

      if (bookmakerName.includes(this.data.searchTerm)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  }

  toggleView() {
    console.log("Toggle view clicked");
    this.showNotification(
      "Toggle view functionality will be implemented",
      "info"
    );
  }

  showHelp() {
    console.log("Help clicked");
    this.showNotification("Help documentation will be available soon", "info");
  }

  handleCheckboxChange(checkbox) {
    console.log("Checkbox changed:", checkbox.checked);

    // Handle sport-level checkbox (select all/deselect all)
    if (checkbox.closest(".sport-row")) {
      const sportItem = checkbox.closest(".sport-item");
      const categoryCheckboxes = sportItem.querySelectorAll(
        ".betting-categories input[type='checkbox']"
      );

      categoryCheckboxes.forEach((categoryCheckbox) => {
        categoryCheckbox.checked = checkbox.checked;
      });
    }

    // Handle category-level checkbox
    if (checkbox.closest(".category-item")) {
      const sportItem = checkbox.closest(".sport-item");
      const sportCheckbox = sportItem.querySelector(
        ".sport-row input[type='checkbox']"
      );
      const categoryCheckboxes = sportItem.querySelectorAll(
        ".betting-categories input[type='checkbox']"
      );

      // Check if all categories are selected
      const allChecked = Array.from(categoryCheckboxes).every(
        (cb) => cb.checked
      );
      const someChecked = Array.from(categoryCheckboxes).some(
        (cb) => cb.checked
      );

      if (allChecked) {
        sportCheckbox.checked = true;
        sportCheckbox.indeterminate = false;
      } else if (someChecked) {
        sportCheckbox.checked = false;
        sportCheckbox.indeterminate = true;
      } else {
        sportCheckbox.checked = false;
        sportCheckbox.indeterminate = false;
      }
    }
  }

  handleActionIcon(icon) {
    const title = icon.getAttribute("title");
    console.log("Action icon clicked:", title);
    this.showNotification(`${title} functionality will be implemented`, "info");
  }

  handleStatusButton(button) {
    const text = button.textContent;
    console.log("Status button clicked:", text);
    this.showNotification(
      `${text} status functionality will be implemented`,
      "info"
    );
  }

  showNotification(message, type) {
    console.log(`${type.toUpperCase()}: ${message}`);
    // You can integrate with a notification system here
  }
}

// Make the component class globally available
window.BookiesComponent = BookiesComponent;
