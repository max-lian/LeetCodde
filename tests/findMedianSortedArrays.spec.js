import { findMedianSortedArrays } from "../src/findMedianSortedArrays";

describe("Test", () => {
  it('test1', async () => {
    const arr1 = [1, 3];
    const arr2 = [2, 4];
    expect(findMedianSortedArrays(arr1, arr2)).toEqual(3);
  });
  it('test2', async () => {
    const arr1 = [1, 3, 8 ,10, 11];
    const arr2 = [2, 4, 8, 10];
    expect(findMedianSortedArrays(arr1, arr2)).toEqual(3);
  });
  it('test3', async () => {
    const arr1 = [1, 3];
    const arr2 = [2];
    expect(findMedianSortedArrays(arr1, arr2)).toEqual(3);
  });
    it('test4', async () => {
    const arr1 = [1, 3, 3, 3, 3, 10];
    const arr2 = [4, 6, 13];
    expect(findMedianSortedArrays(arr1, arr2)).toEqual(3);
  });
});
