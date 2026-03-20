import { myAtoi } from "../src/myAtoi";

describe("Test", () => {
    it('test1', async () => {
        const s = "0-1";
        expect(myAtoi(s)).toEqual(0);
    });
    it('test2', async () => {
        const s = "1337c0d3";
        expect(myAtoi(s)).toEqual(1337);
    });
    it('test3', async () => {
        const s = "words and 987";
        expect(myAtoi(s)).toEqual(0);
    });
    it('test4', async () => {
        const s = "-042";
        expect(myAtoi(s)).toEqual(-42);
    });
    it('test5', async () => {
        const s = "  0000000000012345678";
        expect(myAtoi(s)).toEqual(12345678);
    });
    it('test6', async () => {
        const s = "   +0 123";
        expect(myAtoi(s)).toEqual(0);
    });
});
