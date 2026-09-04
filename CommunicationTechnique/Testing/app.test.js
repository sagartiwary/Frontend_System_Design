const add = require("./app.js");

test("Testing the addition of two number", () => {
  expect(add(1, 2)).toBe(3);
});

test("Testing the addition of two number", () => {
  expect(add(3, 4)).toBe(7);
});

test("Testing the addition of two number", () => {
  expect(add(4, 6)).toBe(10);
});