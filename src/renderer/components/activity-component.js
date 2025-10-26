// Activity Component
class ActivityComponent extends BaseComponent {
  constructor(containerId) {
    super(containerId);
    this.data = {
      activities: [],
    };
  }

  async loadTemplate() {
    if (this.container) {
      this.container.innerHTML = this.template;
    }
  }

  bindEvents() {
    console.log("Activity component events bound");
  }
}

// Export for component system
window.ActivityComponent = ActivityComponent;
