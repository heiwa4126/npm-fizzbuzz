const { test } = require("node:test");
const assert = require("node:assert/strict");
const { fizzbuzz, fizzbuzzAt } = require("../src/index");

test("fizzbuzz function returns the correct greeting", () => {
	const result = fizzbuzz();
	assert.equal(result.next().value, 1);
	assert.equal(result.next().value, 2);
	assert.equal(result.next().value, "Fizz");
	assert.equal(result.next().value, 4);
	assert.equal(result.next().value, "Buzz");
	assert.equal(result.next().value, "Fizz");
	assert.equal(result.next().value, 7);
	assert.equal(result.next().value, 8);
	assert.equal(result.next().value, "Fizz");
	assert.equal(result.next().value, "Buzz");
	assert.equal(result.next().value, 11);
	assert.equal(result.next().value, "Fizz");
	assert.equal(result.next().value, 13);
	assert.equal(result.next().value, 14);
	assert.equal(result.next().value, "FizzBuzz");
	// Add more test cases as needed
});

test("fizzbuzzAt function returns the correct greeting", () => {
	assert.equal(fizzbuzzAt(1), 1);
	assert.equal(fizzbuzzAt(2), 2);
	assert.equal(fizzbuzzAt(3), "Fizz");
	assert.equal(fizzbuzzAt(4), 4);
	assert.equal(fizzbuzzAt(5), "Buzz");
	assert.equal(fizzbuzzAt(6), "Fizz");
	assert.equal(fizzbuzzAt(7), 7);
	assert.equal(fizzbuzzAt(8), 8);
	assert.equal(fizzbuzzAt(9), "Fizz");
	assert.equal(fizzbuzzAt(10), "Buzz");
	assert.equal(fizzbuzzAt(11), 11);
	assert.equal(fizzbuzzAt(12), "Fizz");
	assert.equal(fizzbuzzAt(13), 13);
	assert.equal(fizzbuzzAt(14), 14);
	assert.equal(fizzbuzzAt(15), "FizzBuzz");
	// Add more test cases as needed
});
