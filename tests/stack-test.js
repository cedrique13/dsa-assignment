/**
 * Comprehensive unit tests for Stack implementation using Jest.
 */

const Stack = require("../src/stack");

describe("Stack", () => {
  let stack;

  beforeEach(() => {
    stack = new Stack();
  });

  describe("Initialization", () => {
    test("should initialize correctly", () => {
      expect(stack.isEmpty()).toBe(true);
      expect(stack.size()).toBe(0);
      expect(stack.toString()).toBe("Stack([])");
    });
  });

  describe("Push Operations", () => {
    test("should push elements and increase size correctly", () => {
      expect(stack.size()).toBe(0);

      stack.push(1);
      expect(stack.size()).toBe(1);

      stack.push(2);
      expect(stack.size()).toBe(2);

      stack.push("hello");
      expect(stack.size()).toBe(3);
    });

    test("should handle different data types", () => {
      stack.push(1);
      stack.push("hello");
      stack.push([1, 2, 3]);
      stack.push({ name: "Alice" });

      expect(stack.size()).toBe(4);
      expect(stack.pop()).toEqual({ name: "Alice" });
      expect(stack.pop()).toEqual([1, 2, 3]);
      expect(stack.pop()).toBe("hello");
      expect(stack.pop()).toBe(1);
    });
  });

  describe("Pop Operations", () => {
    test("should follow LIFO order", () => {
      stack.push(1);
      stack.push(2);
      stack.push(3);

      expect(stack.pop()).toBe(3);
      expect(stack.pop()).toBe(2);
      expect(stack.pop()).toBe(1);
    });

    test("should throw error when popping from empty stack", () => {
      expect(() => stack.pop()).toThrow("Cannot pop from empty stack");
    });
  });

  describe("Peek Operations", () => {
    test("should return top element without removing it", () => {
      stack.push(10);
      stack.push(20);

      expect(stack.peek()).toBe(20);
      expect(stack.size()).toBe(2);

      // Peek again should still return 20
      expect(stack.peek()).toBe(20);
      expect(stack.size()).toBe(2);
    });

    test("should throw error when peeking at empty stack", () => {
      expect(() => stack.peek()).toThrow("Cannot peek at empty stack");
    });
  });

  describe("Is Empty Operations", () => {
    test("should correctly report empty state", () => {
      expect(stack.isEmpty()).toBe(true);

      stack.push(1);
      expect(stack.isEmpty()).toBe(false);

      stack.pop();
      expect(stack.isEmpty()).toBe(true);
    });
  });

  describe("String Representation", () => {
    test("should show elements correctly", () => {
      expect(stack.toString()).toBe("Stack([])");

      stack.push(1);
      expect(stack.toString()).toBe("Stack([1])");

      stack.push(2);
      stack.push(3);
      // Should show top to bottom
      expect(stack.toString()).toBe("Stack([3, 2, 1])");
    });
  });

  describe("Performance Tests", () => {
    test("should handle large number of elements", () => {
      // Add 1000 elements
      for (let i = 0; i < 1000; i++) {
        stack.push(i);
      }

      expect(stack.size()).toBe(1000);
      expect(stack.peek()).toBe(999);

      // Remove all elements
      for (let i = 999; i >= 0; i--) {
        expect(stack.pop()).toBe(i);
      }

      expect(stack.isEmpty()).toBe(true);
    });
  });

  describe("Additional Methods", () => {
    test("should support toArray method", () => {
      stack.push(1);
      stack.push(2);
      stack.push(3);

      expect(stack.toArray()).toEqual([3, 2, 1]);
    });

    test("should support clear method", () => {
      stack.push(1);
      stack.push(2);
      stack.push(3);

      expect(stack.size()).toBe(3);
      stack.clear();
      expect(stack.size()).toBe(0);
      expect(stack.isEmpty()).toBe(true);
    });

    test("should support iteration", () => {
      stack.push(1);
      stack.push(2);
      stack.push(3);

      const items = [];
      for (const item of stack) {
        items.push(item);
      }

      expect(items).toEqual([3, 2, 1]);
    });

    test("should support JSON serialization", () => {
      stack.push(1);
      stack.push(2);
      stack.push(3);

      const json = JSON.stringify(stack);
      const parsed = JSON.parse(json);

      expect(parsed.type).toBe("Stack");
      expect(parsed.items).toEqual([3, 2, 1]);
      expect(parsed.size).toBe(3);
    });
  });

  describe("Error Handling", () => {
    test("should maintain state after error operations", () => {
      stack.push(1);
      stack.push(2);

      stack.pop();
      stack.pop();

      expect(() => stack.pop()).toThrow("Cannot pop from empty stack");
      expect(stack.isEmpty()).toBe(true);
      expect(stack.size()).toBe(0);
    });

    test("should handle complex push/pop sequences", () => {
      // Push 1, 2, 3
      stack.push(1);
      stack.push(2);
      stack.push(3);

      // Pop 3, push 4
      expect(stack.pop()).toBe(3);
      stack.push(4);

      // Push 5
      stack.push(5);

      // Expected: [5, 4, 2, 1] (top to bottom)
      expect(stack.pop()).toBe(5);
      expect(stack.pop()).toBe(4);
      expect(stack.pop()).toBe(2);
      expect(stack.pop()).toBe(1);
      expect(stack.isEmpty()).toBe(true);
    });
  });
});
