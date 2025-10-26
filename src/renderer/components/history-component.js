// History Component
class HistoryComponent extends BaseComponent {
  constructor(containerId) {
    super(containerId);
    this.data = {
      history: [],
    };
  }

  async loadTemplate() {
    if (this.container) {
      this.container.innerHTML = this.template;
    }
  }

  bindEvents() {
    console.log("History component events bound");
  }
}

// Export for component system
window.HistoryComponent = HistoryComponent;
