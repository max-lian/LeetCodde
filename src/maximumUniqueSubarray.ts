export function maximumUniqueSubarray(nums: number[]): number {
    let res = 0;
    let currentRes = 0;
    const set = new Set<number>();
    let left = 0;
    for (let right = 0; right < nums.length; right++) {
        const currentValue = nums[right];
        while (set.has(currentValue)) {
            currentRes -= nums[left];
            set.delete(nums[left]);
            left++;
        }
        currentRes += currentValue;
        set.add(currentValue);

        if (currentRes > res) {
            res = currentRes
        }
    }

    return res;
}
