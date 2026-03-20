import { maximumUniqueSubarray } from "../src/maximumUniqueSubarray";

describe("Test", () => {
  it('should return the initial value when no action is applied', async () => {
    const nums =
      [187, 470, 25, 436, 538, 809, 441, 167, 477, 110, 275, 133, 666, 345, 411, 459, 490, 266, 987, 965, 429, 166, 809, 340, 467, 318, 125, 165, 809, 610, 31, 585, 970, 306, 42, 189, 169, 743, 78, 810, 70, 382, 367, 490, 787, 670, 476, 278, 775, 673, 299, 19, 893, 817, 971, 458, 409, 886, 434]
    expect(maximumUniqueSubarray(nums)).toEqual(16911);
  });
  it('test2', async () => {
    const nums =
      [4, 2, 4, 5, 6]
    expect(maximumUniqueSubarray(nums)).toEqual(17);
  });
  it('test3', async () => {
    const nums =
      [10000,1,10000,1,1,1,1,1,1]
    expect(maximumUniqueSubarray(nums)).toEqual(10001);
  });
});
