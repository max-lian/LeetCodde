export function searchInsert(nums: number[], target: number): number {
    let l = 0;
    let r = nums.length - 1;
    while (r - l > 1) {
        const idx = Math.floor((r + l) / 2);
        console.log(nums, target, l, r, idx)
        if (nums[idx] === target) {
            return idx;
        }
        if (nums[idx] > target) {
            r = idx - 1;
        } else {
            l = idx + 1;
        }
    }

    if (nums[l] >= target) {
        return l;
    }
    if (nums[r] === target) {
        return r;
    }
    if (nums[r] < target) {
        return r + 1;
    }
    return r;
};