// Base Component Class
class BaseComponent {
  constructor(containerId) {
    this.containerId = containerId;
    this.container = null;
    this.isInitialized = false;
  }

  async init() {
    if (this.isInitialized) return;

    this.container = document.getElementById(this.containerId);
    if (!this.container) {
      console.error(`Container with id "${this.containerId}" not found`);
      return;
    }

    await this.loadTemplate();
    this.bindEvents();
    this.isInitialized = true;
  }

  async loadTemplate() {
    // Override in subclasses
  }

  bindEvents() {
    // Override in subclasses
  }

  destroy() {
    if (this.container) {
      this.container.innerHTML = "";
    }
    this.isInitialized = false;
  }
}

// Component Manager
class ComponentManager {
  constructor() {
    this.components = new Map();
  }

  async loadComponent(name, containerId) {
    try {
      // Load HTML template
      const response = await fetch(
        `src/renderer/components/${name}-component.html`
      );
      if (!response.ok) {
        throw new Error(`Failed to load ${name} component template`);
      }

      const html = await response.text();

      // Load JavaScript class
      const scriptResponse = await fetch(
        `src/renderer/components/${name}-component.js`
      );
      if (!scriptResponse.ok) {
        throw new Error(`Failed to load ${name} component script`);
      }

      const scriptText = await scriptResponse.text();

      // Execute the script to define the component class
      const script = document.createElement("script");
      script.textContent = scriptText;
      document.head.appendChild(script);

      // Get the component class
      const ComponentClass =
        window[`${name.charAt(0).toUpperCase() + name.slice(1)}Component`];
      console.log(
        `Looking for component class: ${
          name.charAt(0).toUpperCase() + name.slice(1)
        }Component`
      );
      console.log(
        `Available window objects:`,
        Object.keys(window).filter((key) => key.includes("Component"))
      );

      if (!ComponentClass) {
        throw new Error(
          `Component class ${
            name.charAt(0).toUpperCase() + name.slice(1)
          }Component not found`
        );
      }

      // Create component instance
      const component = new ComponentClass(containerId);
      component.template = html;

      // Initialize component
      await component.init();

      // Store component
      this.components.set(name, component);

      return component;
    } catch (error) {
      console.error(`Error loading component ${name}:`, error);
      throw error;
    }
  }

  getComponent(name) {
    return this.components.get(name);
  }

  destroyComponent(name) {
    const component = this.components.get(name);
    if (component) {
      component.destroy();
      this.components.delete(name);
    }
  }
}

// Global component manager instance
window.componentManager = new ComponentManager();

// Make BaseComponent globally available
window.BaseComponent = BaseComponent;
