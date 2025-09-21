/**
 * Unit tests for Queue implementation (starter template).
 */

const Queue = require("../src/queue");

describe("Queue", () => {
  let queue;

  beforeEach(() => {
    queue = new Queue();
  });

  describe("Initialization", () => {
    test("should initialize correctly", () => {
      // TODO: Implement this test when Queue is implemented
      expect(queue).toBeDefined();
    });
  });

  describe("Enqueue Operations", () => {
    test("should enqueue elements and increase size correctly", () => {
      // TODO: Implement this test
      expect(queue.size()).toBe(0);
    });
  });

  describe("Dequeue Operations", () => {
    test("should follow FIFO order", () => {
      // TODO: Implement this test
      expect(queue).toBeDefined();
    });
  });

  describe("Error Handling", () => {
    test("should throw error when dequeuing from empty queue", () => {
      // TODO: Implement this test
      expect(queue).toBeDefined();
    });
  });

  // Additional tests can be added here...
});
