// Login Page JavaScript
document.addEventListener("DOMContentLoaded", () => {
  console.log("Login page loaded");
  console.log("electronAPI available:", !!window.electronAPI);

  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginButton = document.getElementById("loginButton");

  console.log("Elements found:", {
    loginForm: !!loginForm,
    usernameInput: !!usernameInput,
    passwordInput: !!passwordInput,
    loginButton: !!loginButton,
  });

  // Form validation
  const validationRules = {
    username: {
      minLength: 3,
      message: "Username must be at least 3 characters",
    },
    password: {
      minLength: 6,
      message: "Password must be at least 6 characters",
    },
  };

  // Real-time validation
  function validateField(field) {
    console.log("Validating field:", field.name, "value:", field.value);
    const rule = validationRules[field.name];
    const value = field.value.trim();
    const isValid = value.length >= rule.minLength;

    console.log("Validation result:", {
      field: field.name,
      isValid,
      valueLength: value.length,
      minLength: rule.minLength,
    });

    showFieldValidation(field, isValid, isValid ? "" : rule.message);
    updateFormState();

    return isValid;
  }

  function showFieldValidation(field, isValid, message) {
    const errorElement = field.parentNode.querySelector(".error-message");

    // Remove existing validation classes
    field.classList.remove("valid", "invalid");

    if (isValid) {
      field.classList.add("valid");
      if (errorElement) {
        errorElement.textContent = "";
        errorElement.style.display = "none";
      }
    } else {
      field.classList.add("invalid");
      if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
      }
    }
  }

  function updateFormState() {
    const usernameValid =
      usernameInput.value.trim().length >= validationRules.username.minLength;
    const passwordValid =
      passwordInput.value.trim().length >= validationRules.password.minLength;
    const isFormValid = usernameValid && passwordValid;

    console.log("Form state update:", {
      usernameValid,
      passwordValid,
      isFormValid,
    });

    loginButton.disabled = !isFormValid;
  }

  // Event listeners
  usernameInput.addEventListener("input", () => validateField(usernameInput));
  usernameInput.addEventListener("blur", () => {
    usernameInput.classList.remove("focused");
    validateField(usernameInput);
  });
  usernameInput.addEventListener("focus", () => {
    usernameInput.classList.add("focused");
  });

  passwordInput.addEventListener("input", () => validateField(passwordInput));
  passwordInput.addEventListener("blur", () => {
    passwordInput.classList.remove("focused");
    validateField(passwordInput);
  });
  passwordInput.addEventListener("focus", () => {
    passwordInput.classList.add("focused");
  });

  // Form submission
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("Form submitted");

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    console.log("Login attempt:", { username, password: "***" });

    // Show loading state
    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {
      // Use electronAPI for login
      console.log("Calling electronAPI.login...");
      const result = await window.electronAPI.login({ username, password });
      console.log("Login result:", result);

      if (result.success) {
        console.log("Login successful");
        // Navigate to dashboard
        await window.electronAPI.navigateToDashboard();
      } else {
        console.error("Login failed:", result.message);
        showNotification(result.message, "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showNotification("Login failed. Please try again.", "error");
    } finally {
      // Reset button state
      loginButton.disabled = false;
      loginButton.textContent = "Log in";
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !loginButton.disabled) {
      loginForm.dispatchEvent(new Event("submit"));
    } else if (e.key === "Escape") {
      usernameInput.value = "";
      passwordInput.value = "";
      usernameInput.focus();
    }
  });

  // Focus on username field
  usernameInput.focus();

  // Notification function
  function showNotification(message, type) {
    console.log(`${type.toUpperCase()}: ${message}`);
    // You can integrate with a notification system here
  }
});
