import { lengthOfLongestSubstring } from "../src/lengthOfLongestSubstring";

describe("Test", () => {
  it('test1', async () => {
    const s = "abcabcbb"
    expect(lengthOfLongestSubstring(s)).toEqual(3);
  });
  it('test2', async () => {
    const s = "bbbbb"
    expect(lengthOfLongestSubstring(s)).toEqual(1);
  });
  it('test3', async () => {
    const s = "pwwkew"
    expect(lengthOfLongestSubstring(s)).toEqual(3);
  });
});
