/**
 * UI Service
 * Handles UI state management, notifications, and user interactions
 */

class UIService {
  constructor() {
    this.notifications = [];
    this.isLoading = false;
    this.currentView = "login";
  }

  /**
   * Show loading state
   * @param {boolean} show - Whether to show loading
   * @param {string} message - Loading message
   */
  showLoading(show = true, message = "Loading...") {
    this.isLoading = show;
    const body = document.body;

    if (show) {
      body.classList.add("loading");
      this.showNotification(message, "info");
    } else {
      body.classList.remove("loading");
    }
  }

  /**
   * Show notification
   * @param {string} message - Notification message
   * @param {string} type - Notification type (success, error, warning, info)
   * @param {number} duration - Auto-hide duration in ms
   */
  showNotification(message, type = "info", duration = 3000) {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date(),
    };

    this.notifications.push(notification);
    this.renderNotification(notification);

    if (duration > 0) {
      setTimeout(() => {
        this.hideNotification(notification.id);
      }, duration);
    }
  }

  /**
   * Render notification in DOM
   * @param {Object} notification
   */
  renderNotification(notification) {
    const container = this.getNotificationContainer();

    const notificationEl = document.createElement("div");
    notificationEl.className = `notification notification-${notification.type}`;
    notificationEl.setAttribute("data-id", notification.id);

    const icon = this.getNotificationIcon(notification.type);
    notificationEl.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">${icon}</div>
                <div class="notification-message">${notification.message}</div>
                <button class="notification-close" onclick="uiService.hideNotification(${notification.id})">×</button>
            </div>
        `;

    container.appendChild(notificationEl);

    // Add animation
    setTimeout(() => {
      notificationEl.classList.add("show");
    }, 10);
  }

  /**
   * Hide notification
   * @param {number} id - Notification ID
   */
  hideNotification(id) {
    const notificationEl = document.querySelector(`[data-id="${id}"]`);
    if (notificationEl) {
      notificationEl.classList.add("hide");
      setTimeout(() => {
        notificationEl.remove();
      }, 300);
    }

    // Remove from array
    this.notifications = this.notifications.filter((n) => n.id !== id);
  }

  /**
   * Get notification container
   * @returns {HTMLElement}
   */
  getNotificationContainer() {
    let container = document.getElementById("notification-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "notification-container";
      container.className = "notification-container";
      document.body.appendChild(container);
    }
    return container;
  }

  /**
   * Get notification icon based on type
   * @param {string} type
   * @returns {string}
   */
  getNotificationIcon(type) {
    const icons = {
      success: "✓",
      error: "✕",
      warning: "⚠",
      info: "ℹ",
    };
    return icons[type] || icons.info;
  }

  /**
   * Show form validation error
   * @param {HTMLElement} field - Form field element
   * @param {string} message - Error message
   */
  showFieldError(field, message) {
    // Remove existing error
    this.clearFieldError(field);

    field.classList.add("error");

    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
  }

  /**
   * Clear form field error
   * @param {HTMLElement} field - Form field element
   */
  clearFieldError(field) {
    field.classList.remove("error");
    const errorMsg = field.parentNode.querySelector(".error-message");
    if (errorMsg) {
      errorMsg.remove();
    }
  }

  /**
   * Clear all form errors
   */
  clearAllErrors() {
    document.querySelectorAll(".error-message").forEach((msg) => msg.remove());
    document
      .querySelectorAll(".input-field")
      .forEach((field) => field.classList.remove("error"));
  }

  /**
   * Update button state
   * @param {HTMLElement} button - Button element
   * @param {boolean} loading - Whether button is in loading state
   * @param {string} text - Button text
   */
  updateButtonState(button, loading = false, text = null) {
    if (loading) {
      button.disabled = true;
      button.classList.add("loading");
      if (text) button.textContent = text;
    } else {
      button.disabled = false;
      button.classList.remove("loading");
      if (text) button.textContent = text;
    }
  }

  /**
   * Navigate to different view
   * @param {string} view - View name
   */
  navigateTo(view) {
    this.currentView = view;

    // Hide all views
    document
      .querySelectorAll(".view")
      .forEach((v) => v.classList.add("hidden"));

    // Show target view
    const targetView = document.getElementById(`${view}-view`);
    if (targetView) {
      targetView.classList.remove("hidden");
    }
  }

  /**
   * Show modal dialog
   * @param {string} title - Modal title
   * @param {string} content - Modal content
   * @param {Array} buttons - Array of button objects
   */
  showModal(title, content, buttons = []) {
    const modal = document.createElement("div");
    modal.className = "modal-overlay";
    modal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close" onclick="uiService.hideModal()">×</button>
                </div>
                <div class="modal-content">
                    ${content}
                </div>
                <div class="modal-footer">
                    ${buttons
                      .map(
                        (btn) =>
                          `<button class="btn btn-${
                            btn.type || "secondary"
                          }" onclick="${btn.action}">${btn.text}</button>`
                      )
                      .join("")}
                </div>
            </div>
        `;

    document.body.appendChild(modal);

    // Add animation
    setTimeout(() => {
      modal.classList.add("show");
    }, 10);
  }

  /**
   * Hide modal dialog
   */
  hideModal() {
    const modal = document.querySelector(".modal-overlay");
    if (modal) {
      modal.classList.add("hide");
      setTimeout(() => {
        modal.remove();
      }, 300);
    }
  }

  /**
   * Get current view
   * @returns {string}
   */
  getCurrentView() {
    return this.currentView;
  }

  /**
   * Check if currently loading
   * @returns {boolean}
   */
  isLoadingState() {
    return this.isLoading;
  }
}

// Export singleton instance
const uiService = new UIService();
module.exports = uiService;
