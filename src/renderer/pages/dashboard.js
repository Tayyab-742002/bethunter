// Dashboard JavaScript
document.addEventListener("DOMContentLoaded", async () => {
  console.log("Dashboard loaded");
  console.log("Component manager available:", !!window.componentManager);

  // Initialize component manager
  const componentManager = window.componentManager;

  // Tab management
  let currentTab = "stats";

  // Bind tab events
  const tabElements = document.querySelectorAll(".tab");
  console.log("Found tab elements:", tabElements.length);

  tabElements.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const tabName = e.target.getAttribute("data-tab");
      console.log("Tab clicked:", tabName);
      switchTab(tabName);
    });
  });

  // Bind title bar events
  document.getElementById("minimizeBtn").addEventListener("click", () => {
    window.electronAPI.windowControl("minimize");
  });

  document.getElementById("maximizeBtn").addEventListener("click", () => {
    window.electronAPI.windowControl("maximize");
  });

  document.getElementById("closeBtn").addEventListener("click", () => {
    window.electronAPI.windowControl("close");
  });

  // Bind logout event
  document.getElementById("logoutBtn").addEventListener("click", () => {
    // Navigate back to login
    window.location.href = "../pages/login.html";
  });

  // Load initial tab
  await switchTab("stats");

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.altKey) {
      switch (e.key) {
        case "1":
          switchTab("stats");
          break;
        case "2":
          switchTab("history");
          break;
        case "3":
          switchTab("activity");
          break;
        case "4":
          switchTab("bookies");
          break;
        case "5":
          switchTab("schedules");
          break;
        case "6":
          switchTab("proxies");
          break;
      }
    }
  });

  async function switchTab(tabName) {
    console.log(`Switching to tab: ${tabName}`);

    // Update tab buttons
    const allTabs = document.querySelectorAll(".tab");
    console.log("All tabs found:", allTabs.length);

    allTabs.forEach((btn) => {
      btn.classList.remove("active");
    });

    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    console.log("Active tab element:", activeTab);
    if (activeTab) {
      activeTab.classList.add("active");
    }

    // Update tab content
    const allContent = document.querySelectorAll(".tab-content");
    console.log("All content areas found:", allContent.length);

    allContent.forEach((content) => {
      content.classList.remove("active");
    });

    const targetContent = document.getElementById(`${tabName}-content`);
    console.log("Target content element:", targetContent);

    if (targetContent) {
      targetContent.classList.add("active");

      // Load component if not already loaded
      if (!componentManager.getComponent(tabName)) {
        try {
          console.log(`Loading component: ${tabName}`);
          console.log(`Component manager:`, componentManager);
          console.log(`Available components:`, componentManager.components);
          
          // Special handling for bookies component
          if (tabName === 'bookies') {
            await this.loadBookiesComponentDirectly(targetContent);
          } else {
            await componentManager.loadComponent(tabName, `${tabName}-content`);
          }
          
          console.log(`${tabName} component loaded successfully`);
        } catch (error) {
          console.error(`Failed to load ${tabName} component:`, error);
          // Show fallback content
          if (tabName === "bookies") {
            targetContent.innerHTML = `
              <div class="bookies-fallback">
                <h3>Bookies Configuration</h3>
                <p>Bookmaker settings panel will be loaded here.</p>
                <p>Error: ${error.message}</p>
              </div>
            `;
        } else {
            targetContent.innerHTML = `<div class="placeholder-content"><h3>${
              tabName.charAt(0).toUpperCase() + tabName.slice(1)
            }</h3><p>${tabName} data goes here</p></div>`;
          }
        }
      } else {
        console.log(`${tabName} component already loaded`);
      }
    }

    currentTab = tabName;
  }

  // Expose switchTab globally for debugging
  window.switchTab = switchTab;

  // Direct bookies component loading
  async loadBookiesComponentDirectly(targetContent) {
    console.log("Loading bookies component directly");
    
    // Load the HTML content directly
    const bookiesHTML = `
      <!-- Bookies Tab Component -->
      <div class="bookies-component">
        <div class="bookies-panel">
          <!-- Search Bar -->
          <div class="search-section">
            <div class="search-container">
              <input
                type="text"
                class="search-input"
                placeholder="Search for a bookie"
                id="bookieSearchInput"
              />
              <div class="search-icons">
                <button
                  class="search-icon clear-icon"
                  id="clearSearchBtn"
                  title="Clear search"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18M6 6L18 18"
                      stroke="#0078d7"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <button
                  class="search-icon toggle-icon"
                  id="toggleViewBtn"
                  title="Toggle view"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="7"
                      height="7"
                      stroke="#666"
                      stroke-width="1.5"
                      fill="none"
                    />
                    <rect
                      x="14"
                      y="3"
                      width="7"
                      height="7"
                      stroke="#666"
                      stroke-width="1.5"
                      fill="none"
                    />
                    <rect
                      x="3"
                      y="14"
                      width="7"
                      height="7"
                      stroke="#666"
                      stroke-width="1.5"
                      fill="none"
                    />
                    <rect
                      x="14"
                      y="14"
                      width="7"
                      height="7"
                      stroke="#666"
                      stroke-width="1.5"
                      fill="none"
                    />
                  </svg>
                </button>
                <button
                  class="search-icon help-icon"
                  id="helpBtn"
                  title="Help"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#0078d7"
                      stroke-width="2"
                      fill="#0078d7"
                    />
                    <path
                      d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15849 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M12 17H12.01"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Bookmakers List -->
          <div class="bookmakers-list">
            <!-- 1XBETIT -->
            <div class="bookmaker-item" data-bookmaker-id="1xbetit">
              <div class="bookmaker-row">
                <button class="dropdown-btn">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="#0078d7"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <span class="bookmaker-name">1XBETIT</span>
                <div class="status-buttons">
                  <button class="status-btn c-btn">C</button>
                  <button class="status-btn s-btn">S</button>
                  <button class="status-btn p-btn">P</button>
                </div>
                <label class="checkbox-container">
                  <input type="checkbox" checked />
                  <span class="checkmark"></span>
                </label>
                <button class="action-icon settings-icon" title="Settings">⚙️</button>
                <button class="action-icon user-icon" title="Profile">👤</button>
              </div>

              <!-- Sports under 1XBETIT -->
              <div class="sports-list">
                <!-- Futsal -->
                <div class="sport-item" data-sport-id="futsal">
                  <div class="sport-row">
                    <button class="dropdown-btn">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="#666"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                    <span class="sport-name">Futsal</span>
                    <label class="checkbox-container">
                      <input type="checkbox" checked />
                      <span class="checkmark"></span>
                    </label>
                  </div>

                  <!-- Betting Categories under Futsal -->
                  <div class="betting-categories">
                    <div class="categories-grid">
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over Under Team 1</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over Under Team 2</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">To Score</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">European Handicap</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">1-X-2</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Total Over Under</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Even Odd Team 1</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over Under Corners</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Double Chance</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Even Odd Team 2</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over Under Corners Team 1</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Asian Handicap</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over Under Corners Team 2</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Even Odd</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Tennis -->
                <div class="sport-item" data-sport-id="tennis">
                  <div class="sport-row">
                    <button class="dropdown-btn">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="#666"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                    <span class="sport-name">Tennis</span>
                    <label class="checkbox-container">
                      <input type="checkbox" checked />
                      <span class="checkmark"></span>
                    </label>
                  </div>

                  <!-- Betting Categories under Tennis -->
                  <div class="betting-categories">
                    <div class="categories-grid">
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Match Winner</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Set Betting</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Total Games</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Handicap</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Basketball -->
                <div class="sport-item" data-sport-id="basketball">
                  <div class="sport-row">
                    <button class="dropdown-btn">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="#666"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                    <span class="sport-name">Basketball</span>
                    <label class="checkbox-container">
                      <input type="checkbox" checked />
                      <span class="checkmark"></span>
                    </label>
                  </div>

                  <!-- Betting Categories under Basketball -->
                  <div class="betting-categories">
                    <div class="categories-grid">
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Moneyline</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Spread</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Total</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Player Props</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Football -->
                <div class="sport-item" data-sport-id="football">
                  <div class="sport-row">
                    <button class="dropdown-btn">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="#666"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                    <span class="sport-name">Football</span>
                    <label class="checkbox-container">
                      <input type="checkbox" checked />
                      <span class="checkmark"></span>
                    </label>
                  </div>

                  <!-- Betting Categories under Football -->
                  <div class="betting-categories">
                    <div class="categories-grid">
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Match Winner</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Over/Under</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Both Teams Score</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Correct Score</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Badminton -->
                <div class="sport-item" data-sport-id="badminton">
                  <div class="sport-row">
                    <button class="dropdown-btn">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="#666"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                    <span class="sport-name">Badminton</span>
                    <label class="checkbox-container">
                      <input type="checkbox" checked />
                      <span class="checkmark"></span>
                    </label>
                  </div>

                  <!-- Betting Categories under Badminton -->
                  <div class="betting-categories">
                    <div class="categories-grid">
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Match Winner</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Set Betting</span>
                      </label>
                      <label class="category-item">
                        <input type="checkbox" checked />
                        <span class="checkmark"></span>
                        <span class="category-label">Total Points</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Additional bookmakers would go here -->
            <div class="bookmaker-item" data-bookmaker-id="888sportit">
              <div class="bookmaker-row">
                <button class="dropdown-btn">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="#0078d7"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <span class="bookmaker-name">888SPORTIT</span>
                <div class="status-buttons">
                  <button class="status-btn c-btn">C</button>
                  <button class="status-btn s-btn">S</button>
                  <button class="status-btn p-btn">P</button>
                </div>
                <label class="checkbox-container">
                  <input type="checkbox" checked />
                  <span class="checkmark"></span>
                </label>
                <button class="action-icon settings-icon" title="Settings">⚙️</button>
                <button class="action-icon user-icon" title="Profile">👤</button>
              </div>
            </div>

            <div class="bookmaker-item" data-bookmaker-id="bet365">
              <div class="bookmaker-row">
                <button class="dropdown-btn">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="#0078d7"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <span class="bookmaker-name">BET365</span>
                <div class="status-buttons">
                  <button class="status-btn c-btn">C</button>
                  <button class="status-btn s-btn">S</button>
                  <button class="status-btn p-btn">P</button>
                </div>
                <label class="checkbox-container">
                  <input type="checkbox" checked />
                  <span class="checkmark"></span>
                </label>
                <button class="action-icon settings-icon" title="Settings">⚙️</button>
                <button class="action-icon user-icon" title="Profile">👤</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    
    // Set the HTML content
    targetContent.innerHTML = bookiesHTML;
    
    // Bind events
    this.bindBookiesEvents(targetContent);
    
    console.log("Bookies component loaded directly");
  }

  bindBookiesEvents(container) {
    console.log("Binding bookies events");

    // Search functionality
    const searchInput = container.querySelector('#bookieSearchInput');
    const clearBtn = container.querySelector('#clearSearchBtn');
    
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        console.log('Search input:', e.target.value);
      });
    }
    
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
        }
      });
    }

    // Dropdown functionality
    container.addEventListener('click', (e) => {
      if (e.target.closest('.dropdown-btn')) {
        e.preventDefault();
        e.stopPropagation();
        
        const bookmakerItem = e.target.closest('.bookmaker-item');
        const sportItem = e.target.closest('.sport-item');
        
        if (bookmakerItem) {
          this.toggleBookmaker(bookmakerItem);
        } else if (sportItem) {
          this.toggleSport(sportItem);
        }
      }
    });

    // Checkbox functionality
    container.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') {
        this.handleCheckboxChange(e.target);
      }
    });
  }

  toggleBookmaker(bookmakerItem) {
    const isExpanded = bookmakerItem.classList.contains('expanded');
    const dropdownBtn = bookmakerItem.querySelector('.dropdown-btn');
    
    console.log('Toggling bookmaker:', bookmakerItem.dataset.bookmakerId, 'expanded:', isExpanded);
    
    if (isExpanded) {
      bookmakerItem.classList.remove('expanded');
      if (dropdownBtn) {
        dropdownBtn.style.transform = 'rotate(0deg)';
      }
    } else {
      bookmakerItem.classList.add('expanded');
      if (dropdownBtn) {
        dropdownBtn.style.transform = 'rotate(90deg)';
      }
    }
  }

  toggleSport(sportItem) {
    const isExpanded = sportItem.classList.contains('expanded');
    const dropdownBtn = sportItem.querySelector('.dropdown-btn');
    
    console.log('Toggling sport:', sportItem.dataset.sportId, 'expanded:', isExpanded);
    
    if (isExpanded) {
      sportItem.classList.remove('expanded');
      if (dropdownBtn) {
        dropdownBtn.style.transform = 'rotate(0deg)';
      }
    } else {
      sportItem.classList.add('expanded');
      if (dropdownBtn) {
        dropdownBtn.style.transform = 'rotate(90deg)';
      }
    }
  }

  handleCheckboxChange(checkbox) {
    console.log('Checkbox changed:', checkbox.checked);
    
    // Handle sport-level checkbox (select all/deselect all)
    if (checkbox.closest('.sport-row')) {
      const sportItem = checkbox.closest('.sport-item');
      const categoryCheckboxes = sportItem.querySelectorAll('.betting-categories input[type="checkbox"]');
      
      categoryCheckboxes.forEach(categoryCheckbox => {
        categoryCheckbox.checked = checkbox.checked;
      });
    }
    
    // Handle category-level checkbox
    if (checkbox.closest('.category-item')) {
      const sportItem = checkbox.closest('.sport-item');
      const sportCheckbox = sportItem.querySelector('.sport-row input[type="checkbox"]');
      const categoryCheckboxes = sportItem.querySelectorAll('.betting-categories input[type="checkbox"]');
      
      // Check if all categories are selected
      const allChecked = Array.from(categoryCheckboxes).every(cb => cb.checked);
      const someChecked = Array.from(categoryCheckboxes).some(cb => cb.checked);
      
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
});
