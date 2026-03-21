import { intToRoman } from "../src/intToRoman";

describe("Test", () => {
    it('test1', async () => {
        const s = 3749
        expect(intToRoman(s)).toEqual("MMMDCCXLIX");
    });
    it('test2', async () => {
        const s = 58
        expect(intToRoman(s)).toEqual("LVIII");
    });
    it('test3', async () => {
        const s = 1994
        expect(intToRoman(s)).toEqual("MCMXCIV");
    });
});
