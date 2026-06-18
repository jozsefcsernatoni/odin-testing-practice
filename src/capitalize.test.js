const capitalize = require('./capitalize');

test('Capitalizes first letter', () => {
  expect(capitalize("test")).toBe("Test");
});

test('Capitalizes only the first letter', () => {
  expect(capitalize("TEST")).toBe("Test");
});
test('Works with empty string', () => {
  expect(capitalize("")).toBe("");
});
test('Works with letters', () => {
  expect(capitalize("44ST")).toBe("44st");
});
test('Works with puntuation marks', () => {
  expect(capitalize(".4.T")).toBe(".4.t");
});