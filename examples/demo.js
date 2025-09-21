#!/usr/bin/env node

/**
 * Demo script showcasing Stack implementation in enterprise web development scenarios.
 */

const Stack = require("../src/stack");

function demoBasicOperations() {
  console.log("=".repeat(60));
  console.log("BASIC STACK OPERATIONS DEMO");
  console.log("=".repeat(60));

  const stack = new Stack();
  console.log(`Initial stack: ${stack}`);
  console.log(`Is empty: ${stack.isEmpty()}`);
  console.log(`Size: ${stack.size()}`);

  // Push operations
  console.log("\n--- Pushing elements ---");
  const elements = [10, "hello", [1, 2, 3], { name: "Alice" }];

  for (const element of elements) {
    stack.push(element);
    console.log(
      `Pushed ${JSON.stringify(
        element,
      )}, Stack: ${stack}, Size: ${stack.size()}`,
    );
  }

  // Peek operation
  console.log("\n--- Peeking ---");
  console.log(`Top element: ${JSON.stringify(stack.peek())}`);
  console.log(`Stack after peek: ${stack}`);

  // Pop operations
  console.log("\n--- Popping elements (LIFO order) ---");
  while (!stack.isEmpty()) {
    const popped = stack.pop();
    console.log(
      `Popped ${JSON.stringify(popped)}, Stack: ${stack}, Size: ${stack.size()}`,
    );
  }

  console.log(`\nFinal stack: ${stack}`);
  console.log(`Is empty: ${stack.isEmpty()}`);
}

function demoBrowserHistory() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("BROWSER HISTORY SIMULATION");
  console.log("=".repeat(60));

  const history = new Stack();
  let currentPage = null;

  // Simulate page visits
  const pages = [
    "https://www.google.com",
    "https://www.github.com",
    "https://github.com/trending",
    "https://github.com/trending/python",
    "https://stackoverflow.com",
    "https://stackoverflow.com/questions/tagged/python",
  ];

  console.log("--- Navigating to pages ---");
  for (const page of pages) {
    if (currentPage) {
      history.push(currentPage);
    }
    currentPage = page;
    console.log(`Visiting: ${page}`);
    console.log(`History stack: ${history}`);
  }

  console.log("\n--- Using back button ---");
  while (!history.isEmpty() && currentPage) {
    console.log(`Currently on: ${currentPage}`);
    currentPage = history.pop();
    console.log(`Back to: ${currentPage}`);
    console.log(`History stack: ${history}`);
  }

  console.log(`\nReached first page: ${currentPage}`);
}

function demoUndoOperations() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("TEXT EDITOR UNDO SIMULATION");
  console.log("=".repeat(60));

  const undoStack = new Stack();
  let document = "";

  // Simulate document editing operations
  const operations = [
    ["add", "Hello "],
    ["add", "World!"],
    ["add", "\nHow are you?"],
    ["add", "\nI'm fine."],
    ["add", "\nThanks for asking."],
    ["delete", 5], // Delete last 5 characters
    ["add", "ing today."],
    ["add", "\nThe weather is nice."],
    ["delete", 8], // Delete last 8 characters
  ];

  console.log("--- Document editing operations ---");
  for (const [opType, content] of operations) {
    if (opType === "add") {
      // Save state before adding
      undoStack.push(document);
      document += content;
      console.log(`Added: '${content}'`);
    } else if (opType === "delete") {
      // Save state before deleting
      undoStack.push(document);
      document = document.slice(0, -content);
      console.log(`Deleted last ${content} characters`);
    }

    console.log(`Document: '${document}'`);
    console.log(`Undo stack size: ${undoStack.size()}`);
    console.log();
  }

  console.log("--- Using undo functionality ---");
  while (!undoStack.isEmpty()) {
    document = undoStack.pop();
    console.log(`Undo -> Document: '${document}'`);
    console.log(`Undo stack size: ${undoStack.size()}`);
  }
}

function demoExpressionEvaluation() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("POSTFIX EXPRESSION EVALUATION");
  console.log("=".repeat(60));

  function evaluatePostfix(expression) {
    const stack = new Stack();
    const tokens = expression.split(" ");

    console.log(`Evaluating: ${expression}`);
    console.log("Step-by-step evaluation:");

    for (const token of tokens) {
      if (/^-?\d+$/.test(token)) {
        // Operand - push to stack
        stack.push(parseInt(token));
        console.log(`  Push ${token}: ${stack}`);
      } else {
        // Operator - pop operands and compute
        if (stack.size() < 2) {
          throw new Error(
            `Invalid expression: insufficient operands for operator '${token}'`,
          );
        }

        const b = stack.pop();
        const a = stack.pop();

        let result;
        switch (token) {
          case "+":
            result = a + b;
            break;
          case "-":
            result = a - b;
            break;
          case "*":
            result = a * b;
            break;
          case "/":
            if (b === 0) {
              throw new Error("Division by zero");
            }
            result = Math.floor(a / b); // Integer division
            break;
          default:
            throw new Error(`Unknown operator: ${token}`);
        }

        stack.push(result);
        console.log(
          `  ${a} ${token} ${b} = ${result}, Push ${result}: ${stack}`,
        );
      }
    }

    if (stack.size() !== 1) {
      throw new Error("Invalid expression: too many operands");
    }

    return stack.pop();
  }

  // Test expressions
  const expressions = [
    "3 4 + 2 *", // (3 + 4) * 2 = 14
    "5 1 2 + 4 * + 3 -", // 5 + (1 + 2) * 4 - 3 = 14
    "15 7 1 1 + - / 3 * 2 1 1 + + -", // Complex expression
  ];

  for (const expr of expressions) {
    try {
      const result = evaluatePostfix(expr);
      console.log(`\nResult: ${result}`);
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
    console.log("-".repeat(40));
  }
}

function demoErrorHandling() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("ERROR HANDLING DEMONSTRATION");
  console.log("=".repeat(60));

  const stack = new Stack();

  console.log("Testing operations on empty stack:");

  try {
    stack.pop();
  } catch (error) {
    console.log(`✓ Pop from empty stack: ${error.message}`);
  }

  try {
    stack.peek();
  } catch (error) {
    console.log(`✓ Peek at empty stack: ${error.message}`);
  }

  console.log(`\nStack state after errors: ${stack}`);
  console.log(`Is empty: ${stack.isEmpty()}`);
  console.log(`Size: ${stack.size()}`);
}

function demoPerformanceTest() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("PERFORMANCE TEST");
  console.log("=".repeat(60));

  const stack = new Stack();
  const numOperations = 100000;

  console.log(`Testing with ${numOperations.toLocaleString()} operations...`);

  // Test push performance
  const pushStartTime = process.hrtime.bigint();
  for (let i = 0; i < numOperations; i++) {
    stack.push(i);
  }
  const pushEndTime = process.hrtime.bigint();
  const pushTime = Number(pushEndTime - pushStartTime) / 1000000; // Convert to milliseconds

  console.log(
    `Push ${numOperations.toLocaleString()} elements: ${pushTime.toFixed(4)} ms`,
  );
  console.log(
    `Average time per push: ${((pushTime / numOperations) * 1000).toFixed(
      2,
    )} microseconds`,
  );

  // Test peek performance
  const peekStartTime = process.hrtime.bigint();
  for (let i = 0; i < 1000; i++) {
    // Peek 1000 times
    stack.peek();
  }
  const peekEndTime = process.hrtime.bigint();
  const peekTime = Number(peekEndTime - peekStartTime) / 1000000;

  console.log(`Peek 1000 times: ${peekTime.toFixed(4)} ms`);
  console.log(
    `Average time per peek: ${((peekTime / 1000) * 1000).toFixed(
      2,
    )} microseconds`,
  );

  // Test pop performance
  const popStartTime = process.hrtime.bigint();
  for (let i = 0; i < numOperations; i++) {
    stack.pop();
  }
  const popEndTime = process.hrtime.bigint();
  const popTime = Number(popEndTime - popStartTime) / 1000000;

  console.log(
    `Pop ${numOperations.toLocaleString()} elements: ${popTime.toFixed(4)} ms`,
  );
  console.log(
    `Average time per pop: ${((popTime / numOperations) * 1000).toFixed(
      2,
    )} microseconds`,
  );

  console.log(`\nFinal stack size: ${stack.size()}`);
  console.log(`Is empty: ${stack.isEmpty()}`);
}

function demoAdvancedFeatures() {
  console.log(`\n${"=".repeat(60)}`);
  console.log("ADVANCED FEATURES DEMONSTRATION");
  console.log("=".repeat(60));

  const stack = new Stack();

  // Push some elements
  stack.push("first");
  stack.push("second");
  stack.push("third");

  console.log("--- Iterator Support ---");
  console.log("Using for...of loop:");
  for (const item of stack) {
    console.log(`  Item: ${item}`);
  }

  console.log("\n--- Array Conversion ---");
  const array = stack.toArray();
  console.log(`Stack as array: [${array.join(", ")}]`);

  console.log("\n--- JSON Serialization ---");
  const json = JSON.stringify(stack, null, 2);
  console.log("JSON representation:");
  console.log(json);

  console.log("\n--- Clear Operation ---");
  console.log(`Before clear: ${stack}`);
  stack.clear();
  console.log(`After clear: ${stack}`);
  console.log(`Is empty: ${stack.isEmpty()}`);
}

function main() {
  console.log("STACK DATA STRUCTURE DEMONSTRATIONS");
  console.log("Enterprise Web Development - Week 3 Assignment");

  try {
    demoBasicOperations();
    demoBrowserHistory();
    demoUndoOperations();
    demoExpressionEvaluation();
    demoErrorHandling();
    demoPerformanceTest();
    demoAdvancedFeatures();

    console.log(`\n${"=".repeat(60)}`);
    console.log("ALL DEMONSTRATIONS COMPLETED SUCCESSFULLY!");
    console.log("=".repeat(60));
  } catch (error) {
    console.log(`\nError during demonstration: ${error.message}`);
    console.error(error.stack);
  }
}

// Run the demo if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = {
  demoBasicOperations,
  demoBrowserHistory,
  demoUndoOperations,
  demoExpressionEvaluation,
  demoErrorHandling,
  demoPerformanceTest,
  demoAdvancedFeatures,
};
