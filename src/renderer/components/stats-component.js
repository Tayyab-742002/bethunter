// Stats Component
class StatsComponent extends BaseComponent {
  constructor(containerId) {
    super(containerId);
    this.data = {
      bookiesStats: [],
      notifications: [],
    };
  }

  async loadTemplate() {
    if (this.container) {
      this.container.innerHTML = this.template;
    }
  }

  bindEvents() {
    // Stats component doesn't need complex event handling for now
    console.log("Stats component events bound");
  }
}

// Export for component system
window.StatsComponent = StatsComponent;
