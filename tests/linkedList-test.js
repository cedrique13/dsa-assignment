/**
 * Unit tests for Linked List implementation (starter template).
 */

const { LinkedList } = require("../src/linkedList");

describe("LinkedList", () => {
  let linkedList;

  beforeEach(() => {
    linkedList = new LinkedList();
  });

  describe("Initialization", () => {
    test("should initialize correctly", () => {
      // TODO: Implement this test when LinkedList is implemented
      expect(linkedList).toBeDefined();
    });
  });

  describe("Append Operations", () => {
    test("should append elements and increase size correctly", () => {
      // TODO: Implement this test
      expect(linkedList.size()).toBe(0);
    });
  });

  describe("Prepend Operations", () => {
    test("should prepend elements correctly", () => {
      // TODO: Implement this test
      expect(linkedList).toBeDefined();
    });
  });

  describe("Delete Operations", () => {
    test("should delete elements correctly", () => {
      // TODO: Implement this test
      expect(linkedList).toBeDefined();
    });
  });

  // Additional tests can be added here...
});
