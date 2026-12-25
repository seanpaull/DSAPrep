const test = require("node:test");
const assert = require("node:assert/strict");

const {hasNearbyDuplicate} = require("./Nearby-duplicate-bruteforce");

const cases = [
  { nums: [4, 1, 7, 4], k: 3, expected: true },
  { nums: [4, 1, 7, 4], k: 2, expected: false },
  { nums: [4, 4, 7, 1], k: 3, expected: true },
  { nums: [4, 1, 7, 4, 4], k: 1, expected: true },
  { nums: [], k: 0, expected: false },
  { nums: [5], k: 0, expected: false },
  { nums: [1, 1], k: 0, expected: false },
  // add your edge cases here
];

for (const { nums, k, expected } of cases) {
  test(`[${nums}], k=${k} -> ${expected}`, () => {
    assert.equal(hasNearbyDuplicate(nums, k), expected);
  });
}