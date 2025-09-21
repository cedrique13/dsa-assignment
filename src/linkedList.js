/**
 * Linked List Implementation - Dynamic data structure
 * Enterprise Use Case: Dynamic data, implementing other structures
 */

class Node {
  /**
   * Node class for linked list.
   * @param {*} data - Data to store in the node
   */
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    /** Initialize empty linked list. */
    // TODO: Initialize head pointer
    this.head = null;
    this._size = 0;
  }

  /**
   * Add item to end of linked list.
   * Time Complexity: O(n)
   *
   * @param {*} data - Element to add to list
   */
  append(data) {
    // TODO: Implement append operation
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this._size++;
  }

  /**
   * Add item to beginning of linked list.
   * Time Complexity: O(1)
   *
   * @param {*} data - Element to add to list
   */
  prepend(data) {
    // TODO: Implement prepend operation
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this._size++;
  }

  /**
   * Remove first occurrence of item from linked list.
   * Time Complexity: O(n)
   *
   * @param {*} data - Element to remove from list
   * @returns {boolean} True if item was found and removed, False otherwise
   */
  delete(data) {
    // TODO: Implement delete operation
    if (!this.head) {
      return false;
    }

    if (this.head.data === data) {
      this.head = this.head.next;
      this._size--;
      return true;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.data === data) {
        current.next = current.next.next;
        this._size--;
        return true;
      }
      current = current.next;
    }

    return false;
  }

  /**
   * Find first occurrence of item in linked list.
   * Time Complexity: O(n)
   *
   * @param {*} data - Element to search for
   * @returns {boolean} True if item found, False otherwise
   */
  find(data) {
    // TODO: Implement find operation
    let current = this.head;
    while (current) {
      if (current.data === data) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

  /**
   * Get number of items in linked list.
   * Time Complexity: O(1)
   *
   * @returns {number} Number of items in list
   */
  size() {
    // TODO: Return list size
    return this._size;
  }

  /**
   * Check if linked list is empty.
   * Time Complexity: O(1)
   *
   * @returns {boolean} True if list is empty, False otherwise
   */
  isEmpty() {
    // TODO: Implement empty check
    return this._size === 0;
  }

  /**
   * String representation of linked list.
   * @returns {string} String representation
   */
  toString() {
    // TODO: Implement string representation
    const items = [];
    let current = this.head;
    while (current) {
      items.push(current.data);
      current = current.next;
    }
    return `LinkedList([${items.join(", ")}])`;
  }
}

module.exports = { LinkedList, Node };
