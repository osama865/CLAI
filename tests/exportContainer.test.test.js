Certainly! Below is an example of how you can write unit tests using Jest for your code:

```javascript
// Importing the required dependencies
const { sum, subtract } = require('./your-code');

// Test case for the sum function
test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

// Test case for the subtract function
test('subtracts 2 - 1 to equal 1', () => {
  expect(subtract(2, 1)).toBe(1);
});
```

In the above example, we assume that the `sum` and `subtract` functions are defined inside a file named `your-code.js` in the same directory as your unit test file.

Remember to replace `'./your-code'` with the correct path to your code file.

To run the Jest tests, make sure you have Jest installed globally or as a dependency in your project, and then execute the command `jest` in your terminal or command prompt.