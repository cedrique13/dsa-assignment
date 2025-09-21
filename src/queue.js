/**
 * Queue Implementation - First In, First Out (FIFO)
 * Enterprise Use Case: Print jobs, request handling, BFS algorithms
 */

class Queue {
  constructor() {
    /** Initialize empty queue using JavaScript array. */
    // TODO: Initialize internal storage
    this._items = [];
  }

  /**
   * Add item to rear of queue.
   * Time Complexity: O(1)
   *
   * @param {*} item - Element to add to queue
   */
  enqueue(item) {
    // TODO: Implement enqueue operation
    this._items.push(item);
  }

  /**
   * Remove and return front item from queue.
   * Time Complexity: O(1)
   *
   * @returns {*} Front item from queue
   * @throws {Error} If queue is empty
   */
  dequeue() {
    // TODO: Implement dequeue operation with error handling
    if (this.isEmpty()) {
      throw new Error("Cannot dequeue from empty queue");
    }
    return this._items.shift();
  }

  /**
   * Return front item without removing it.
   * Time Complexity: O(1)
   *
   * @returns {*} Front item from queue
   * @throws {Error} If queue is empty
   */
  front() {
    // TODO: Implement front operation
    if (this.isEmpty()) {
      throw new Error("Cannot get front of empty queue");
    }
    return this._items[0];
  }

  /**
   * Check if queue is empty.
   * Time Complexity: O(1)
   *
   * @returns {boolean} True if queue is empty, False otherwise
   */
  isEmpty() {
    // TODO: Implement empty check
    return this._items.length === 0;
  }

  /**
   * Get number of items in queue.
   * Time Complexity: O(1)
   *
   * @returns {number} Number of items in queue
   */
  size() {
    // TODO: Return queue size
    return this._items.length;
  }

  /**
   * String representation of queue (front to rear).
   * @returns {string} String representation
   */
  toString() {
    // TODO: Implement string representation
    if (this.isEmpty()) {
      return "Queue([])";
    }
    return `Queue([${this._items.join(", ")}])`;
  }
}

module.exports = Queue;
