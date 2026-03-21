import { strStr2 } from "../src/strStr";

describe("Test", () => {
    it('test1', async () => {
        const s1 = "mississippi";
        const s2 = "pi";
        expect(strStr2(s1, s2)).toEqual(9);
    });
    it('test2', async () => {
        const s1 = "sadbutsad";
        const s2 = "sad";
        expect(strStr2(s1, s2)).toEqual(0);
    });
        it('test3', async () => {
        const s1 = "leetcode";
        const s2 = "leeto";
        expect(strStr2(s1, s2)).toEqual(-1);
    });
});
