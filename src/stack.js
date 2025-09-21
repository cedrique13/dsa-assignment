/**
 * Stack Implementation - Last In, First Out (LIFO)
 * Enterprise Use Case: Browser back button, undo operations, function call management
 */

class Stack {
  constructor() {
    /** Initialize empty stack using JavaScript array. */
    this._items = [];
  }

  /**
   * Add item to top of stack.
   * Time Complexity: O(1)
   *
   * @param {*} item - Element to add to stack
   */
  push(item) {
    this._items.push(item);
  }

  /**
   * Remove and return top item from stack.
   * Time Complexity: O(1)
   *
   * @returns {*} Top item from stack
   * @throws {Error} If stack is empty
   */
  pop() {
    if (this.isEmpty()) {
      throw new Error("Cannot pop from empty stack");
    }
    return this._items.pop();
  }

  /**
   * Return top item without removing it.
   * Time Complexity: O(1)
   *
   * @returns {*} Top item from stack
   * @throws {Error} If stack is empty
   */
  peek() {
    if (this.isEmpty()) {
      throw new Error("Cannot peek at empty stack");
    }
    return this._items[this._items.length - 1];
  }

  /**
   * Check if stack is empty.
   * Time Complexity: O(1)
   *
   * @returns {boolean} True if stack is empty, False otherwise
   */
  isEmpty() {
    return this._items.length === 0;
  }

  /**
   * Get number of items in stack.
   * Time Complexity: O(1)
   *
   * @returns {number} Number of items in stack
   */
  size() {
    return this._items.length;
  }

  /**
   * String representation of stack (top to bottom).
   * @returns {string} String representation
   */
  toString() {
    if (this.isEmpty()) {
      return "Stack([])";
    }

    // Show top to bottom (most recent first)
    const itemsStr = this._items.slice().reverse().join(", ");
    return `Stack([${itemsStr}])`;
  }

  /**
   * Detailed representation for debugging.
   * @returns {string} Detailed representation
   */
  inspect() {
    return `Stack(${JSON.stringify(this._items)})`;
  }

  /**
   * Support for console.log and string interpolation.
   * @returns {string} String representation
   */
  [Symbol.toPrimitive]() {
    return this.toString();
  }

  /**
   * Support for JSON.stringify.
   * @returns {Object} JSON representation
   */
  toJSON() {
    return {
      type: "Stack",
      items: this._items.slice().reverse(), // Show top to bottom
      size: this.size(),
    };
  }

  /**
   * Iterator support for for...of loops.
   * @yields {*} Each item in the stack (top to bottom)
   */
  * [Symbol.iterator]() {
    for (let i = this._items.length - 1; i >= 0; i--) {
      yield this._items[i];
    }
  }

  /**
   * Get all items as an array (top to bottom).
   * @returns {Array} Array representation of stack
   */
  toArray() {
    return this._items.slice().reverse();
  }

  /**
   * Clear all items from the stack.
   * Time Complexity: O(1)
   */
  clear() {
    this._items = [];
  }
}

module.exports = Stack;
