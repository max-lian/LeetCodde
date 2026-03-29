import { searchInsert } from "../src/searchInsert";

describe("Test", () => {
    it('test1', async () => {
        const arr = [1, 3, 5, 6];
        const target = 5;
        expect(searchInsert(arr, target)).toEqual(2);
    });
    it('test2', async () => {
        const arr = [1, 3, 5, 6]
        const target = 2;
        expect(searchInsert(arr, target)).toEqual(1);
    });
    it('test3', async () => {
        const arr = [1, 3, 5, 6];
        const target = 7;
        expect(searchInsert(arr, target)).toEqual(4);
    });
    it('test4', async () => {
        const arr = [1, 3, 5];
        const target = 4;
        expect(searchInsert(arr, target)).toEqual(2);
    });
    it('test5', async () => {
        const arr = [3,4,5,6,7,8];
        const target = 6;
        expect(searchInsert(arr, target)).toEqual(3);
    });
});
