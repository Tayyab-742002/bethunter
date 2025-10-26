// Import services
const authService = require("./services/authService");
const uiService = require("./services/uiService");

// Login form handling
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const usernameField = document.getElementById("username");
  const passwordField = document.getElementById("password");
  const loginButton = document.querySelector(".login-button");

  // Check for existing session on load
  if (authService.validateSession()) {
    console.log("Valid session found, redirecting to dashboard...");
    // In a real app, redirect to dashboard
    uiService.showNotification("Welcome back!", "success");
  }

  // Validation rules
  const validationRules = {
    username: {
      required: true,
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9_]+$/,
      messages: {
        required: "Username is required",
        minLength: "Username must be at least 3 characters",
        maxLength: "Username must be less than 50 characters",
        pattern: "Username can only contain letters, numbers, and underscores",
      },
    },
    password: {
      required: true,
      minLength: 6,
      maxLength: 100,
      messages: {
        required: "Password is required",
        minLength: "Password must be at least 6 characters",
        maxLength: "Password must be less than 100 characters",
      },
    },
  };

  // Real-time validation function
  function validateField(field, value) {
    const fieldName = field.id;
    const rules = validationRules[fieldName];
    const errors = [];

    // Required validation
    if (rules.required && !value.trim()) {
      errors.push(rules.messages.required);
    }

    // Length validations
    if (value.trim()) {
      if (rules.minLength && value.length < rules.minLength) {
        errors.push(rules.messages.minLength);
      }
      if (rules.maxLength && value.length > rules.maxLength) {
        errors.push(rules.messages.maxLength);
      }
      if (rules.pattern && !rules.pattern.test(value)) {
        errors.push(rules.messages.pattern);
      }
    }

    return errors;
  }

  // Show field validation result
  function showFieldValidation(field, errors) {
    // Clear previous errors
    uiService.clearFieldError(field);

    if (errors.length > 0) {
      // Show first error
      uiService.showFieldError(field, errors[0]);
      field.classList.add("error");
      field.classList.remove("valid");
    } else if (field.value.trim()) {
      // Show success state
      field.classList.remove("error");
      field.classList.add("valid");
    } else {
      // Clear all states
      field.classList.remove("error", "valid");
    }
  }

  // Real-time validation on input
  function setupRealTimeValidation() {
    // Username field validation
    usernameField.addEventListener("input", function () {
      const errors = validateField(this, this.value);
      showFieldValidation(this, errors);
      updateFormState();
    });

    usernameField.addEventListener("blur", function () {
      const errors = validateField(this, this.value);
      showFieldValidation(this, errors);
      updateFormState();
    });

    // Password field validation
    passwordField.addEventListener("input", function () {
      const errors = validateField(this, this.value);
      showFieldValidation(this, errors);
      updateFormState();
    });

    passwordField.addEventListener("blur", function () {
      const errors = validateField(this, this.value);
      showFieldValidation(this, errors);
      updateFormState();
    });
  }

  // Update form state based on validation
  function updateFormState() {
    const usernameErrors = validateField(usernameField, usernameField.value);
    const passwordErrors = validateField(passwordField, passwordField.value);

    const isFormValid =
      usernameErrors.length === 0 &&
      passwordErrors.length === 0 &&
      usernameField.value.trim() &&
      passwordField.value.trim();

    // Update button state
    loginButton.disabled = !isFormValid;

    // Remove any inline styles that might override CSS
    loginButton.style.opacity = "";
    loginButton.style.cursor = "";
  }

  // Comprehensive form validation
  function validateForm() {
    let isValid = true;
    const allErrors = [];

    // Clear previous errors
    uiService.clearAllErrors();

    // Validate username
    const usernameErrors = validateField(usernameField, usernameField.value);
    if (usernameErrors.length > 0) {
      uiService.showFieldError(usernameField, usernameErrors[0]);
      allErrors.push(...usernameErrors);
      isValid = false;
    }

    // Validate password
    const passwordErrors = validateField(passwordField, passwordField.value);
    if (passwordErrors.length > 0) {
      uiService.showFieldError(passwordField, passwordErrors[0]);
      allErrors.push(...passwordErrors);
      isValid = false;
    }

    // Show summary if multiple errors
    if (allErrors.length > 1) {
      uiService.showNotification(
        `Please fix ${allErrors.length} validation errors`,
        "error",
        5000
      );
    }

    return isValid;
  }

  // Enhanced form submission with better error handling
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      uiService.showNotification("Please fix the errors above", "error");
      return;
    }

    // Show loading state
    uiService.showLoading(true, "Authenticating...");
    uiService.updateButtonState(loginButton, true, "Logging in...");

    try {
      const result = await authService.authenticate(
        usernameField.value.trim(),
        passwordField.value
      );

      if (result.success) {
        uiService.showNotification("Login successful!", "success");

        // Clear form and reset states
        loginForm.reset();
        uiService.clearAllErrors();
        document.querySelectorAll(".input-field").forEach((field) => {
          field.classList.remove("error", "valid");
        });

        // Update form state
        updateFormState();

        // Navigate to dashboard
        console.log("User authenticated:", result.user);

        // Simulate navigation delay
        setTimeout(() => {
          uiService.showNotification("Redirecting to dashboard...", "info");

          // Navigate to dashboard
          if (typeof require !== "undefined") {
            const { ipcRenderer } = require("electron");
            console.log("Attempting to navigate to dashboard...");

            // Add timeout to prevent hanging
            const navigationTimeout = setTimeout(() => {
              console.log("Navigation timeout, using fallback...");
              window.location.href = "dashboard.html";
            }, 3000);

            ipcRenderer
              .invoke("navigate-to-dashboard")
              .then((response) => {
                clearTimeout(navigationTimeout);
                console.log("Navigation response:", response);
                if (response.success) {
                  console.log("Successfully navigated to dashboard");
                } else {
                  console.error("Navigation failed:", response.error);
                  console.log("Trying fallback navigation...");
                  // Fallback to direct navigation
                  window.location.href = "dashboard.html";
                }
              })
              .catch((error) => {
                clearTimeout(navigationTimeout);
                console.error("Navigation error:", error);
                console.log("Trying fallback navigation due to error...");
                // Fallback to direct navigation
                window.location.href = "dashboard.html";
              });
          } else {
            // Fallback for web version
            console.log("Using fallback navigation");
            window.location.href = "dashboard.html";
          }
        }, 1000);
      } else {
        uiService.showNotification(result.message, "error");

        // Show specific field errors if available
        if (result.fieldErrors) {
          Object.keys(result.fieldErrors).forEach((fieldName) => {
            const field = document.getElementById(fieldName);
            if (field) {
              uiService.showFieldError(field, result.fieldErrors[fieldName]);
            }
          });
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      uiService.showNotification("Login failed. Please try again.", "error");
    } finally {
      // Reset button state
      uiService.showLoading(false);
      uiService.updateButtonState(loginButton, false, "Log in");
    }
  });

  // Enhanced keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    // Enter key on password field submits form
    if (e.key === "Enter" && e.target === passwordField) {
      if (!loginButton.disabled) {
        loginForm.dispatchEvent(new Event("submit"));
      }
    }

    // Escape key clears form
    if (e.key === "Escape") {
      loginForm.reset();
      uiService.clearAllErrors();
      document.querySelectorAll(".input-field").forEach((field) => {
        field.classList.remove("error", "valid");
      });
      updateFormState();
    }
  });

  // Initialize real-time validation
  setupRealTimeValidation();

  // Initial form state
  updateFormState();

  // Add visual feedback for field states
  document.querySelectorAll(".input-field").forEach((field) => {
    field.addEventListener("focus", function () {
      this.parentNode.classList.add("focused");
    });

    field.addEventListener("blur", function () {
      this.parentNode.classList.remove("focused");
    });
  });
});

// Electron-specific functionality
if (typeof require !== "undefined") {
  const { ipcRenderer } = require("electron");

  // Handle window controls
  document.addEventListener("DOMContentLoaded", function () {
    // Add window control buttons if needed
    // This would be handled by the main process
  });
}
