const { test } = require("node:test");
const assert = require("node:assert/strict");
const { parsePositiveInteger } = require("../src/parse");

test("parsePositiveInteger returns the correct value for valid positive integers", () => {
	assert.equal(parsePositiveInteger("123"), 123);
	assert.equal(parsePositiveInteger("42"), 42);
	assert.equal(parsePositiveInteger("1000"), 1000);
	// Add more test cases for valid positive integers
});

test("parsePositiveInteger returns null for invalid inputs", () => {
	assert.equal(parsePositiveInteger("abc"), null);
	assert.equal(parsePositiveInteger("-10"), null);
	assert.equal(parsePositiveInteger("0"), null);
	// Add more test cases for invalid inputs
});
