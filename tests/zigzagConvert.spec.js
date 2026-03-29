import { zigzagConvert } from "../src/zigzagConvert";

describe("Test", () => {
    it('test1', async () => {
        const s1 = "PAYPALISHIRING";
        const number = 3;
        expect(zigzagConvert(s1, number)).toEqual("PAHNAPLSIIGYIR");
    });
    it('test2', async () => {
        const s1 = "PAYPALISHIRING";
        const number = 4;
        expect(zigzagConvert(s1, number)).toEqual("PINALSIGYAHRPI");
    });
        it('test3', async () => {
        const s1 = "A";
        const number = 1;
        expect(zigzagConvert(s1, number)).toEqual("A");
    });
});
