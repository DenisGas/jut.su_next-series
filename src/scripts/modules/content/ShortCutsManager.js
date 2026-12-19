import BaseManager from './BaseManager.js';

class ShortCutsManager extends BaseManager {
  #shortcuts = {};

  #eventListener;

  constructor() {
    super();
    this.#initializeEventListeners();
  }

  registerShortcut(
    key,
    callback,
    excludeSelectors = ['#message', 'input[type="text"][name="ystext"]']
  ) {
    this.#shortcuts[key] = { callback, excludeSelectors };
  }

  #initializeEventListeners() {
    this.#eventListener = (event) => {
      const key = event.code;
      // console.log(`Key pressed: ${key}`); // Debug log
      if (this.#shortcuts[key]) {
        const { callback, excludeSelectors } = this.#shortcuts[key];
        if (
          !excludeSelectors.some(
            (selector) =>
              document.activeElement === document.querySelector(selector)
          )
        ) {
          event.preventDefault();
          event.stopPropagation();
          callback(event);
        }
      }
    };
    document.addEventListener('keydown', this.#eventListener, true);
  }

  removeShortcut(key) {
    delete this.#shortcuts[key];
  }

  clearAllShortcuts() {
    this.#shortcuts = {};
  }

  disable() {
    document.removeEventListener('keydown', this.#eventListener, true);
  }

  // update(newShortcuts) {
  //   this.disable();
  //   this.#shortcuts = newShortcuts;
  //   this.#initializeEventListeners();
  // }

  update() {
    this.disable();
    this.#initializeEventListeners();
  }
}

export default ShortCutsManager;
